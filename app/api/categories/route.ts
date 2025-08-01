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
    const categories = db.collection('categories');

    // Prevent duplicate category names (case-insensitive)
    const existing = await categories.findOne({ name: { $regex: `^${name}$`, $options: 'i' } });
    if (existing) {
      return NextResponse.json({ error: 'A category with this name already exists.' }, { status: 409 });
    }

    const newCategory = {
      name,
      image,
      selected: false, // Default to not selected
      createdAt: new Date(),
    };
    const result = await categories.insertOne(newCategory);
    return NextResponse.json({ ...newCategory, _id: result.insertedId }, { status: 201 });
  } catch (error: any) {
    console.error('Error adding category:', error);
    return NextResponse.json({ error: 'Failed to add category', details: error?.message || error?.toString() }, { status: 500 });
  }
}

export async function GET() {
  try {
    const client = await clientPromise;
    const db = client.db('shootingwala');
    const categories = db.collection('categories');
    const all = await categories.find({}).toArray();
    return NextResponse.json({ categories: all });
  } catch (error) {
    return NextResponse.json({ error: 'Failed to fetch categories.' }, { status: 500 });
  }
}

export async function PATCH(req: NextRequest) {
  try {
    const { id, name, image, selected } = await req.json();
    if (!id) {
      return NextResponse.json({ error: 'Category id is required.' }, { status: 400 });
    }
    const client = await clientPromise;
    const db = client.db('shootingwala');
    const categories = db.collection('categories');
    const update: any = {};
    if (name) update.name = name;
    if (image) update.image = image;
    if (typeof selected === 'boolean') update.selected = selected;
    if (Object.keys(update).length === 0) {
      return NextResponse.json({ error: 'No fields to update.' }, { status: 400 });
    }
    // Prevent duplicate category names (case-insensitive, excluding self)
    if (name) {
      const existing = await categories.findOne({ name: { $regex: `^${name}$`, $options: 'i' }, _id: { $ne: new ObjectId(id) } });
      if (existing) {
        return NextResponse.json({ error: 'A category with this name already exists.' }, { status: 409 });
      }
    }
    const result = await categories.updateOne(
      { _id: new ObjectId(id) },
      { $set: update }
    );
    if (result.matchedCount === 0) {
      return NextResponse.json({ error: 'Category not found.' }, { status: 404 });
    }
    return NextResponse.json({ success: true });
  } catch (error) {
    return NextResponse.json({ error: 'Failed to update category.' }, { status: 500 });
  }
} 