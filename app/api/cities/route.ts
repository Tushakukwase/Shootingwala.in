import { NextRequest, NextResponse } from 'next/server';
import clientPromise from '@/lib/mongodb';
import { ObjectId } from 'mongodb';

export async function POST(req: NextRequest) {
  try {
    const { name, image } = await req.json();
    if (!name || !image) {
      return NextResponse.json({ error: 'Name and image are required.' }, { status: 400 });
    }
    const client = await clientPromise;
    const db = client.db('shootingwala');
    const cities = db.collection('cities');

    // Prevent duplicate city names (case-insensitive)
    const existing = await cities.findOne({ name: { $regex: `^${name}$`, $options: 'i' } });
    if (existing) {
      return NextResponse.json({ error: 'A city with this name already exists.' }, { status: 409 });
    }

    const newCity = {
      name,
      image,
      selected: false, // Default to not selected
      createdAt: new Date(),
    };
    const result = await cities.insertOne(newCity);
    return NextResponse.json({ ...newCity, _id: result.insertedId }, { status: 201 });
  } catch (error: any) {
    console.error('Error adding city:', error);
    return NextResponse.json({ error: 'Failed to add city', details: error?.message || error?.toString() }, { status: 500 });
  }
}

export async function GET() {
  try {
    const client = await clientPromise;
    const db = client.db('shootingwala');
    const cities = db.collection('cities');
    const all = await cities.find({}).toArray();
    return NextResponse.json({ cities: all });
  } catch (error) {
    return NextResponse.json({ error: 'Failed to fetch cities.' }, { status: 500 });
  }
}

export async function DELETE(req: NextRequest) {
  try {
    const { id } = await req.json();
    if (!id) {
      return NextResponse.json({ error: 'City id is required.' }, { status: 400 });
    }
    const client = await clientPromise;
    const db = client.db('shootingwala');
    const cities = db.collection('cities');
    const result = await cities.deleteOne({ _id: new ObjectId(id) });
    if (result.deletedCount === 0) {
      return NextResponse.json({ error: 'City not found.' }, { status: 404 });
    }
    return NextResponse.json({ success: true });
  } catch (error) {
    return NextResponse.json({ error: 'Failed to delete city.' }, { status: 500 });
  }
}

export async function PATCH(req: NextRequest) {
  try {
    const { id, name, image, selected } = await req.json();
    if (!id) {
      return NextResponse.json({ error: 'City id is required.' }, { status: 400 });
    }
    const client = await clientPromise;
    const db = client.db('shootingwala');
    const cities = db.collection('cities');
    const update: any = {};
    if (name) update.name = name;
    if (image) update.image = image;
    if (typeof selected === 'boolean') update.selected = selected;
    if (Object.keys(update).length === 0) {
      return NextResponse.json({ error: 'No fields to update.' }, { status: 400 });
    }
    // Prevent duplicate city names (case-insensitive, excluding self)
    if (name) {
      const existing = await cities.findOne({ name: { $regex: `^${name}$`, $options: 'i' }, _id: { $ne: new ObjectId(id) } });
      if (existing) {
        return NextResponse.json({ error: 'A city with this name already exists.' }, { status: 409 });
      }
    }
    const result = await cities.updateOne(
      { _id: new ObjectId(id) },
      { $set: update }
    );
    if (result.matchedCount === 0) {
      return NextResponse.json({ error: 'City not found.' }, { status: 404 });
    }
    return NextResponse.json({ success: true });
  } catch (error) {
    return NextResponse.json({ error: 'Failed to update city.' }, { status: 500 });
  }
} 