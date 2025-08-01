import { NextRequest, NextResponse } from 'next/server';
import clientPromise from '@/lib/mongodb';
import { ObjectId } from 'mongodb';

export async function POST(req: NextRequest) {
  try {
    const { name, location, rating, reviews, price, image, tags, categories, description, contactInfo } = await req.json();
    if (!name || !location || !image) {
      return NextResponse.json({ error: 'Name, location, and image are required.' }, { status: 400 });
    }
    const client = await clientPromise;
    const db = client.db('shootingwala');
    const photographers = db.collection('photographers');

    // Prevent duplicate photographer names (case-insensitive)
    const existing = await photographers.findOne({ name: { $regex: `^${name}$`, $options: 'i' } });
    if (existing) {
      return NextResponse.json({ error: 'A photographer with this name already exists.' }, { status: 409 });
    }

    const newPhotographer = {
      name,
      location,
      rating: rating || 0,
      reviews: reviews || 0,
      price: price || "₹0",
      image,
      tags: tags || [],
      categories: categories || [],
      description: description || "",
      contactInfo: contactInfo || {},
      createdAt: new Date(),
    };
    const result = await photographers.insertOne(newPhotographer);
    return NextResponse.json({ ...newPhotographer, _id: result.insertedId }, { status: 201 });
  } catch (error: any) {
    console.error('Error adding photographer:', error);
    return NextResponse.json({ error: 'Failed to add photographer', details: error?.message || error?.toString() }, { status: 500 });
  }
}

export async function GET(req: NextRequest) {
  try {
    const { searchParams } = new URL(req.url);
    const category = searchParams.get('category');
    const city = searchParams.get('city');
    
    const client = await clientPromise;
    const db = client.db('shootingwala');
    const photographers = db.collection('photographers');
    
    let query: any = {};
    
    if (category) {
      query.categories = { $in: [category] };
    }
    
    if (city) {
      query.location = { $regex: city, $options: 'i' };
    }
    
    const all = await photographers.find(query).toArray();
    return NextResponse.json({ photographers: all });
  } catch (error) {
    return NextResponse.json({ error: 'Failed to fetch photographers.' }, { status: 500 });
  }
}

export async function DELETE(req: NextRequest) {
  try {
    const { id } = await req.json();
    if (!id) {
      return NextResponse.json({ error: 'Photographer id is required.' }, { status: 400 });
    }
    const client = await clientPromise;
    const db = client.db('shootingwala');
    const photographers = db.collection('photographers');
    const result = await photographers.deleteOne({ _id: new ObjectId(id) });
    if (result.deletedCount === 0) {
      return NextResponse.json({ error: 'Photographer not found.' }, { status: 404 });
    }
    return NextResponse.json({ success: true });
  } catch (error) {
    return NextResponse.json({ error: 'Failed to delete photographer.' }, { status: 500 });
  }
}

export async function PATCH(req: NextRequest) {
  try {
    const { id, name, location, rating, reviews, price, image, tags, categories, description, contactInfo } = await req.json();
    if (!id) {
      return NextResponse.json({ error: 'Photographer id is required.' }, { status: 400 });
    }
    const client = await clientPromise;
    const db = client.db('shootingwala');
    const photographers = db.collection('photographers');
    const update: any = {};
    if (name) update.name = name;
    if (location) update.location = location;
    if (rating !== undefined) update.rating = rating;
    if (reviews !== undefined) update.reviews = reviews;
    if (price) update.price = price;
    if (image) update.image = image;
    if (tags) update.tags = tags;
    if (categories) update.categories = categories;
    if (description) update.description = description;
    if (contactInfo) update.contactInfo = contactInfo;
    
    if (Object.keys(update).length === 0) {
      return NextResponse.json({ error: 'No fields to update.' }, { status: 400 });
    }
    
    // Prevent duplicate photographer names (case-insensitive, excluding self)
    if (name) {
      const existing = await photographers.findOne({ name: { $regex: `^${name}$`, $options: 'i' }, _id: { $ne: new ObjectId(id) } });
      if (existing) {
        return NextResponse.json({ error: 'A photographer with this name already exists.' }, { status: 409 });
      }
    }
    
    const result = await photographers.updateOne(
      { _id: new ObjectId(id) },
      { $set: update }
    );
    if (result.matchedCount === 0) {
      return NextResponse.json({ error: 'Photographer not found.' }, { status: 404 });
    }
    return NextResponse.json({ success: true });
  } catch (error) {
    return NextResponse.json({ error: 'Failed to update photographer.' }, { status: 500 });
  }
} 