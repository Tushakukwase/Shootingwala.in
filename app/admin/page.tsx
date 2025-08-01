"use client";

import { useState, useEffect, useRef, useCallback } from "react";
import { LayoutDashboard, Users, ShoppingCart, BarChart2, Settings as SettingsIcon, Trash } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import NextImage from "next/image";
import { Upload, X, Eye, Download, Edit3, ImageIcon, Check, Plus, Trash2, Search, Tag, CheckCircle } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";

const menuItems = [
  { key: "dashboard", label: "Dashboard", icon: <LayoutDashboard className="w-5 h-5 mr-3" /> },
  { key: "users", label: "User Management", icon: <Users className="w-5 h-5 mr-3" /> },
  { key: "orders", label: "Orders", icon: <ShoppingCart className="w-5 h-5 mr-3" /> },
  { key: "reports", label: "Reports", icon: <BarChart2 className="w-5 h-5 mr-3" /> },
  { key: "settings", label: "Settings", icon: <SettingsIcon className="w-5 h-5 mr-3" /> },
  { key: "heroimg", label: "Hero Section Image", icon: <img src="/front%20img.jpg" alt="Hero" className="w-5 h-5 mr-3 rounded-full border border-gray-300 object-cover" /> },
  { key: "categories", label: "Popular Searches Categories", icon: <BarChart2 className="w-5 h-5 mr-3 text-orange-500" /> },
  { key: "cities", label: "Popular Searches Cities", icon: <BarChart2 className="w-5 h-5 mr-3 text-blue-500" /> },
  { key: "photographers", label: "Photographers", icon: <Users className="w-5 h-5 mr-3 text-green-500" /> },
];

function HeroImageManager() {
  const [selectedImage, setSelectedImage] = useState<string | null>(null);
  const [isDragging, setIsDragging] = useState(false);
  const [isUploading, setIsUploading] = useState(false);
  const [imageData, setImageData] = useState("");
  const [showPreview, setShowPreview] = useState(true);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleDragOver = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(true);
  }, []);

  const handleDragLeave = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
  }, []);

  const handleDrop = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);

    const files = Array.from(e.dataTransfer.files);
    const imageFile = files.find((file) => file.type.startsWith("image/"));

    if (imageFile) {
      handleFileUpload(imageFile);
    }
  }, []);

  const handleFileUpload = (file: File) => {
    if (file.size > 1.5 * 1024 * 1024) {
      alert("Image is too large. Please select an image under 1.5MB.");
      return;
    }
    setIsUploading(true);
    const reader = new FileReader();

    reader.onload = (e) => {
      const result = e.target?.result as string;
      setSelectedImage(result);
      setImageData(result);
      setIsUploading(false);
    };

    reader.readAsDataURL(file);
  };

  const handleFileSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      handleFileUpload(file);
    }
  };

  const handleUpdateImage = async () => {
    if (imageData) {
      setIsUploading(true);
      try {
        const res = await fetch('/api/hero-image', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ image: imageData })
        });
        const data = await res.json();
        setIsUploading(false);
        if (!res.ok) {
          alert(data.error || 'Failed to update hero image');
          return;
        }
        setSelectedImage(imageData);
        alert('Hero image updated!');
      } catch (err) {
        setIsUploading(false);
        alert('Failed to update hero image');
      }
    }
  };

  const handleRemoveImage = () => {
    setSelectedImage(null);
    setImageData("");
    if (fileInputRef.current) {
      fileInputRef.current.value = "";
    }
  };

  useEffect(() => {
    // Fetch current hero image from API for preview
    fetch('/api/hero-image')
      .then(res => res.json())
      .then(data => {
        if (data.image) setSelectedImage(data.image);
      });
  }, []);

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-blue-50 p-4">
      <div className="max-w-4xl mx-auto space-y-6">
        {/* Header */}
        <div className="text-center space-y-2">
          <h1 className="text-3xl font-bold text-gray-900">Hero Section Manager</h1>
          <p className="text-gray-600">Upload and manage your hero section images with ease</p>
        </div>

        {/* Main Content */}
        <div className="grid lg:grid-cols-2 gap-6">
          {/* Upload Section */}
          <Card className="shadow-xl border-0 bg-white/80 backdrop-blur-sm">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Upload className="w-5 h-5 text-blue-600" />
                Image Upload
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-6">
              {/* Drag and Drop Area */}
              <div
                onDragOver={handleDragOver}
                onDragLeave={handleDragLeave}
                onDrop={handleDrop}
                className={`relative border-2 border-dashed rounded-xl p-8 text-center transition-all duration-300 ${
                  isDragging
                    ? "border-blue-500 bg-blue-50 scale-105"
                    : "border-gray-300 hover:border-blue-400 hover:bg-gray-50"
                }`}
              >
                <input
                  ref={fileInputRef}
                  type="file"
                  accept="image/*"
                  onChange={handleFileSelect}
                  className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
                />

                <div className="space-y-4">
                  <div className="mx-auto w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center">
                    <ImageIcon className="w-8 h-8 text-blue-600" />
                  </div>

                  <div>
                    <p className="text-lg font-semibold text-gray-900">
                      {isDragging ? "Drop your image here" : "Drag & drop your image"}
                    </p>
                    <p className="text-gray-500">or click to browse files</p>
                  </div>

                  <Badge variant="secondary" className="bg-blue-50 text-blue-700">
                    Supports: JPG, PNG, WebP, GIF
                  </Badge>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="flex gap-3">
                <Button
                  onClick={() => setShowPreview(!showPreview)}
                  variant="outline"
                  className="flex-1 border-gray-300 hover:bg-gray-50 bg-transparent"
                >
                  <Eye className="w-4 h-4 mr-2" />
                  {showPreview ? "Hide" : "Show"} Preview
                </Button>
                <Button
                  onClick={handleUpdateImage}
                  disabled={!imageData && !selectedImage}
                  className="flex-1 bg-blue-600 hover:bg-blue-700 text-white"
                >
                  <Check className="w-4 h-4 mr-2" />
                  Update Image
                </Button>
              </div>
            </CardContent>
          </Card>

          {/* Preview Section */}
          <Card className="shadow-xl border-0 bg-white/80 backdrop-blur-sm">
            <CardHeader>
              <div className="flex items-center justify-between">
                <CardTitle className="flex items-center gap-2">
                  <Eye className="w-5 h-5 text-green-600" />
                  Live Preview
                </CardTitle>
                {selectedImage && (
                  <Button
                    onClick={handleRemoveImage}
                    variant="outline"
                    size="sm"
                    className="text-red-600 border-red-200 hover:bg-red-50 bg-transparent"
                  >
                    <X className="w-4 h-4 mr-1" />
                    Remove
                  </Button>
                )}
              </div>
            </CardHeader>
            <CardContent>
              {showPreview && selectedImage ? (
                <div className="space-y-4">
                  <div className="relative aspect-video rounded-xl overflow-hidden bg-gradient-to-br from-gray-100 to-gray-200 shadow-inner">
                    {isUploading ? (
                      <div className="absolute inset-0 flex items-center justify-center">
                        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
                      </div>
                    ) : (
                      <NextImage
                        src={selectedImage || "/placeholder.svg"}
                        alt="Hero section preview"
                        fill
                        className="object-cover"
                        priority
                      />
                    )}
                  </div>

                  {/* Image Info */}
                  <div className="bg-gray-50 rounded-lg p-4 space-y-2">
                    <div className="flex items-center justify-between">
                      <span className="text-sm font-medium text-gray-700">Status:</span>
                      <Badge className="bg-green-100 text-green-800">Ready to use</Badge>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-sm font-medium text-gray-700">Format:</span>
                      <span className="text-sm text-gray-600">
                        {selectedImage && selectedImage.startsWith("data:") ? "Base64 Encoded" : "URL"}
                      </span>
                    </div>
                  </div>

                  {/* Additional Actions */}
                  <div className="flex gap-2">
                    <Button
                      variant="outline"
                      size="sm"
                      className="flex-1 border-blue-200 text-blue-600 hover:bg-blue-50 bg-transparent"
                    >
                      <Edit3 className="w-4 h-4 mr-1" />
                      Edit
                    </Button>
                    <Button
                      variant="outline"
                      size="sm"
                      className="flex-1 border-green-200 text-green-600 hover:bg-green-50 bg-transparent"
                    >
                      <Download className="w-4 h-4 mr-1" />
                      Download
                    </Button>
                  </div>
                </div>
              ) : (
                <div className="aspect-video rounded-xl bg-gradient-to-br from-gray-100 to-gray-200 flex items-center justify-center">
                  <div className="text-center space-y-3">
                    <div className="w-16 h-16 bg-gray-300 rounded-full flex items-center justify-center mx-auto">
                      <ImageIcon className="w-8 h-8 text-gray-500" />
                    </div>
                    <p className="text-gray-500 font-medium">No image selected</p>
                    <p className="text-sm text-gray-400">Upload an image to see preview</p>
                  </div>
                </div>
              )}
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}

interface Category {
  id: string
  name: string
  image: string
  searchCount?: number
  isPopular?: boolean
  selected?: boolean;
}

function CategoryManager() {
  const [categoryName, setCategoryName] = useState("")
  const [categoryImage, setCategoryImage] = useState<string | null>(null)
  const [isDragging, setIsDragging] = useState(false)
  const [searchTerm, setSearchTerm] = useState("")
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null)
  const [photographers, setPhotographers] = useState<Photographer[]>([])
  const fileInputRef = useRef<HTMLInputElement>(null)

  const [categories, setCategories] = useState<Category[]>([])
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const [editId, setEditId] = useState<string | null>(null);
  const [editName, setEditName] = useState("");
  const [editImage, setEditImage] = useState<string | null>(null);
  const editFileInputRef = useRef<HTMLInputElement>(null);

  // Fetch categories and photographers from MongoDB on mount
  useEffect(() => {
    setLoading(true);
    Promise.all([
      fetch('/api/categories').then(res => res.json()),
      fetch('/api/photographers').then(res => res.json())
    ])
    .then(([categoriesData, photographersData]) => {
      const normalizedCategories = (categoriesData.categories || []).map((cat: any) => ({
        ...cat,
        id: cat._id ? cat._id.toString() : cat.id
      }));
      const normalizedPhotographers = (photographersData.photographers || []).map((photographer: any) => ({
        ...photographer,
        id: photographer._id ? photographer._id.toString() : photographer.id
      }));
      setCategories(normalizedCategories);
      setPhotographers(normalizedPhotographers);
      setLoading(false);
    })
    .catch(() => {
      setError('Failed to load categories');
      setLoading(false);
    });
  }, []);

  const handleFileUpload = (file: File) => {
    const reader = new FileReader()
    reader.onload = (e) => {
      setCategoryImage(e.target?.result as string)
    }
    reader.readAsDataURL(file)
  }

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault()
    setIsDragging(true)
  }

  const handleDragLeave = (e: React.DragEvent) => {
    e.preventDefault()
    setIsDragging(false)
  }

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault()
    setIsDragging(false)
    const files = Array.from(e.dataTransfer.files)
    const imageFile = files.find((file) => file.type.startsWith("image/"))
    if (imageFile) {
      handleFileUpload(imageFile)
    }
  }

  const handleFileSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (file) {
      handleFileUpload(file)
    }
  }

  const addCategory = async () => {
    if (categoryName.trim() && categoryImage) {
      try {
        const res = await fetch('/api/categories', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ name: categoryName.trim(), image: categoryImage })
        });
        const data = await res.json();
        if (!res.ok) {
          alert(data.error || 'Failed to add category');
          return;
        }
        setCategories([...categories, data]);
        setCategoryName("");
        setCategoryImage(null);
        if (fileInputRef.current) {
          fileInputRef.current.value = "";
        }
      } catch (err) {
        alert('Failed to add category');
      }
    }
  }

  const deleteCategory = (id: string) => {
    setCategories(categories.filter((cat) => cat.id !== id))
  }

  const filteredCategories = categories.filter((category) =>
    category.name.toLowerCase().includes(searchTerm.toLowerCase()),
  )

  const startEdit = (category: Category) => {
    setEditId(category.id);
    setEditName(category.name);
    setEditImage(category.image);
  };

  const cancelEdit = () => {
    setEditId(null);
    setEditName("");
    setEditImage(null);
    if (editFileInputRef.current) editFileInputRef.current.value = "";
  };

  const handleEditFileSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (ev) => {
        setEditImage(ev.target?.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  const saveEdit = () => {
    if (!editName.trim() || !editImage) return;
    // Prevent duplicate name (except for the one being edited)
    if (categories.some(cat => cat.id !== editId && cat.name.trim().toLowerCase() === editName.trim().toLowerCase())) {
      alert("A category with this name already exists.");
      return;
    }
    setCategories(categories.map(cat =>
      cat.id === editId ? { ...cat, name: editName.trim(), image: editImage! } : cat
    ));
    cancelEdit();
  };

  const handleCategoryClick = (categoryName: string) => {
    setSelectedCategory(selectedCategory === categoryName ? null : categoryName);
  };

  const getPhotographersByCategory = (categoryName: string) => {
    return photographers.filter(photographer => 
      photographer.categories.includes(categoryName)
    );
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-orange-50 via-white to-red-50 p-4">
      <div className="max-w-6xl mx-auto space-y-8">
        {/* Header */}
        <div className="text-center space-y-4">
          <div className="inline-flex items-center gap-3 bg-white/80 backdrop-blur-sm px-6 py-3 rounded-full shadow-lg">
            <Tag className="w-6 h-6 text-orange-600" />
            <h1 className="text-3xl font-bold bg-gradient-to-r from-orange-600 to-red-600 bg-clip-text text-transparent">
              Popular Search Categories
            </h1>
          </div>
          <p className="text-gray-600 max-w-2xl mx-auto">
            Manage and organize your photography categories to help users find exactly what they're looking for
          </p>
        </div>

        {/* Add Category Form */}
        <Card className="shadow-2xl border-0 bg-white/90 backdrop-blur-sm overflow-hidden">
          <CardHeader className="bg-gradient-to-r from-orange-500 to-red-500 text-white">
            <CardTitle className="flex items-center gap-2">
              <Plus className="w-5 h-5" />
              Add New Category
            </CardTitle>
          </CardHeader>
          <CardContent className="p-6 space-y-6">
            <div className="grid md:grid-cols-2 gap-6">
              {/* Category Name */}
              <div className="space-y-3">
                <Label htmlFor="categoryName" className="text-sm font-semibold text-gray-700">
                  Category Name
                </Label>
                <Input
                  id="categoryName"
                  type="text"
                  placeholder="Enter category name (e.g., Wedding Photography)"
                  value={categoryName}
                  onChange={(e) => setCategoryName(e.target.value)}
                  className="h-12 border-gray-200 focus:border-orange-500 focus:ring-orange-500"
                />
              </div>

              {/* Category Image Upload */}
              <div className="space-y-3">
                <Label className="text-sm font-semibold text-gray-700">Category Image</Label>
                <div
                  onDragOver={handleDragOver}
                  onDragLeave={handleDragLeave}
                  onDrop={handleDrop}
                  className={`relative border-2 border-dashed rounded-lg p-4 text-center transition-all duration-300 ${
                    isDragging
                      ? "border-orange-500 bg-orange-50 scale-105"
                      : "border-gray-300 hover:border-orange-400 hover:bg-gray-50"
                  }`}
                >
                  <input
                    ref={fileInputRef}
                    type="file"
                    accept="image/*"
                    onChange={handleFileSelect}
                    className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
                  />

                  {categoryImage ? (
                    <div className="relative">
                      <div className="w-20 h-20 mx-auto rounded-lg overflow-hidden">
                        <NextImage
                          src={categoryImage || "/placeholder.svg"}
                          alt="Preview"
                          width={80}
                          height={80}
                          className="object-cover"
                        />
                      </div>
                      <Button
                        type="button"
                        onClick={() => setCategoryImage(null)}
                        variant="outline"
                        size="sm"
                        className="mt-2 text-red-600 border-red-200 hover:bg-red-50 bg-transparent"
                      >
                        <X className="w-3 h-3 mr-1" />
                        Remove
                      </Button>
                    </div>
                  ) : (
                    <div className="space-y-2">
                      <Upload className="w-8 h-8 text-gray-400 mx-auto" />
                      <p className="text-sm text-gray-600">{isDragging ? "Drop image here" : "Click or drag image"}</p>
                    </div>
                  )}
                </div>
              </div>
            </div>

            <Button
              onClick={addCategory}
              disabled={!categoryName.trim() || !categoryImage}
              className="w-full h-12 bg-gradient-to-r from-orange-500 to-red-500 hover:from-orange-600 hover:to-red-600 text-white font-semibold transition-all duration-200 transform hover:scale-[1.02] disabled:opacity-50 disabled:cursor-not-allowed"
            >
              <Plus className="w-5 h-5 mr-2" />
              Add Category
            </Button>
          </CardContent>
        </Card>

        {/* Existing Categories */}
        <Card className="shadow-2xl border-0 bg-white/90 backdrop-blur-sm">
          <CardHeader className="bg-gradient-to-r from-blue-500 to-purple-500 text-white">
            <div className="flex items-center justify-between">
              <CardTitle className="flex items-center gap-2">
                <ImageIcon className="w-5 h-5" />
                Existing Categories ({filteredCategories.length})
              </CardTitle>
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-white/70 w-4 h-4" />
                <Input
                  type="text"
                  placeholder="Search categories..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="pl-10 h-9 bg-white/20 border-white/30 text-white placeholder:text-white/70 focus:bg-white/30"
                />
              </div>
            </div>
          </CardHeader>
          <CardContent className="p-6">
            {filteredCategories.length === 0 ? (
              <div className="text-center py-12">
                <ImageIcon className="w-16 h-16 text-gray-300 mx-auto mb-4" />
                <p className="text-gray-500 text-lg">No categories found</p>
                <p className="text-gray-400">Add your first category to get started</p>
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {filteredCategories.map((category) => {
                  const isEditing = editId === category.id;
                  return (
                    <Card
                      key={category.id}
                      className="group hover:shadow-xl transition-all duration-300 transform hover:scale-105 border-0 bg-gradient-to-br from-white to-gray-50"
                    >
                      <CardContent className="p-4 relative">
                        {category.selected && (
                          <span className="absolute top-2 right-2 z-10">
                            <CheckCircle className="w-6 h-6 text-green-500" />
                          </span>
                        )}
                        {isEditing ? (
                          <div className="mt-4 p-4 bg-gray-50 rounded-lg border">
                            <div className="flex flex-col md:flex-row gap-4 items-center w-full">
                              <Input
                                type="text"
                                value={editName}
                                onChange={e => setEditName(e.target.value)}
                                className="flex-1 h-10 text-base text-gray-900 px-3 py-2 border border-gray-300 rounded focus:border-blue-500 focus:ring-blue-500 bg-white"
                                placeholder="Edit category name"
                              />
                              <div className="flex items-center gap-2 w-full md:w-auto">
                                <input
                                  id={`edit-file-${category.id}`}
                                  ref={editFileInputRef}
                                  type="file"
                                  accept="image/*"
                                  onChange={handleEditFileSelect}
                                  className="hidden"
                                />
                                <label htmlFor={`edit-file-${category.id}`} className="inline-flex items-center justify-center w-10 h-10 bg-gray-100 border border-gray-300 rounded-full cursor-pointer hover:bg-gray-200 transition" title="Change image">
                                  <Upload className="w-5 h-5 text-gray-600" />
                                </label>
                              </div>
                            </div>
                            {editImage && (
                              <NextImage
                                src={editImage}
                                alt="Preview"
                                width={64}
                                height={64}
                                className="object-cover rounded border mt-4 mx-auto"
                              />
                            )}
                            <div className="flex gap-2 mt-4">
                              <Button onClick={saveEdit} className="bg-blue-600 text-white">Save</Button>
                              <Button onClick={cancelEdit} variant="outline">Cancel</Button>
                            </div>
                          </div>
                        ) : (
                          <>
                            <div className="flex items-center space-x-4">
                              <div className="relative">
                                <div className="w-16 h-16 rounded-xl overflow-hidden bg-gradient-to-br from-orange-100 to-red-100 flex items-center justify-center">
                                                            <NextImage
                            src={category.image || "/placeholder.svg"}
                            alt={category.name}
                            width={64}
                            height={64}
                            className="object-cover"
                          />
                                </div>
                                {category.isPopular && (
                                  <Badge className="absolute -top-2 -right-2 bg-gradient-to-r from-yellow-400 to-orange-500 text-white text-xs">
                                    Hot
                                  </Badge>
                                )}
                              </div>

                              <div className="flex-1 min-w-0">
                                <h3 
                                  className="font-semibold text-gray-900 truncate cursor-pointer hover:text-orange-600 transition-colors"
                                  onClick={() => handleCategoryClick(category.name)}
                                  title="Click to view similar photographers"
                                >
                                  {category.name}
                                </h3>
                                <p className="text-sm text-gray-500">{category.searchCount} searches</p>
                                <div className="flex items-center gap-2 mt-2">
                                  <Badge
                                    variant="outline"
                                    className={`text-xs ${
                                      category.isPopular
                                        ? "border-green-200 text-green-700 bg-green-50"
                                        : "border-gray-200 text-gray-600 bg-gray-50"
                                    }`}
                                  >
                                    {category.isPopular ? "Popular" : "Standard"}
                                  </Badge>
                                  <Badge
                                    variant="outline"
                                    className="text-xs border-orange-200 text-orange-700 bg-orange-50 cursor-pointer hover:bg-orange-100"
                                    onClick={() => handleCategoryClick(category.name)}
                                  >
                                    View Photographers
                                  </Badge>
                                </div>
                              </div>

                              <div className="flex flex-col gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                                <Button
                                  variant="outline"
                                  size="sm"
                                  className="text-blue-600 border-blue-200 hover:bg-blue-50 bg-transparent"
                                  onClick={() => startEdit(category)}
                                >
                                  <Edit3 className="w-3 h-3" />
                                </Button>
                                <Button
                                  onClick={() => deleteCategory(category.id)}
                                  variant="outline"
                                  size="sm"
                                  className="text-red-600 border-red-200 hover:bg-red-50 bg-transparent"
                                >
                                  <Trash2 className="w-3 h-3" />
                                </Button>
                                <Button
                                  variant={category.selected ? "success" : "outline"}
                                  className={`mr-2 ${category.selected ? 'bg-green-500 text-white border-green-500' : ''}`}
                                  onClick={async () => {
                                    try {
                                      await fetch('/api/categories', {
                                        method: 'PATCH',
                                        headers: { 'Content-Type': 'application/json' },
                                        body: JSON.stringify({ id: category.id, selected: !category.selected })
                                      });
                                      // Refresh the list from backend
                                      const refreshed = await fetch('/api/categories').then(res => res.json());
                                      setCategories((refreshed.categories || []).map((c: any) => ({
                                        ...c,
                                        id: c._id ? c._id.toString() : c.id
                                      })));
                                    } catch (err) {
                                      alert('Failed to update category selection');
                                    }
                                  }}
                                  title={category.selected ? "Selected for Home Page" : "Show on Home Page"}
                                >
                                  <CheckCircle className={category.selected ? "text-white" : "text-gray-400"} />
                                </Button>
                              </div>
                            </div>
                          </>
                        )}
                      </CardContent>
                    </Card>
                  );
                })}
              </div>
            )}
          </CardContent>
        </Card>

        {/* Stats Section */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <Card className="bg-gradient-to-br from-blue-500 to-blue-600 text-white border-0">
            <CardContent className="p-6 text-center">
              <div className="text-3xl font-bold">{categories.length}</div>
              <div className="text-blue-100">Total Categories</div>
            </CardContent>
          </Card>
          <Card className="bg-gradient-to-br from-green-500 to-green-600 text-white border-0">
            <CardContent className="p-6 text-center">
              <div className="text-3xl font-bold">{categories.filter((c) => c.isPopular).length}</div>
              <div className="text-green-100">Popular Categories</div>
            </CardContent>
          </Card>
          <Card className="bg-gradient-to-br from-purple-500 to-purple-600 text-white border-0">
            <CardContent className="p-6 text-center">
              <div className="text-3xl font-bold">
                {categories.reduce((sum, c) => sum + (c.searchCount || 0), 0).toLocaleString()}
              </div>
              <div className="text-purple-100">Total Searches</div>
            </CardContent>
          </Card>
        </div>

        {/* Similar Photographers by Category */}
        {selectedCategory && (
          <Card className="shadow-2xl border-0 bg-white/90 backdrop-blur-sm overflow-hidden">
            <CardHeader className="bg-gradient-to-r from-green-500 to-emerald-500 text-white">
              <CardTitle className="flex items-center gap-2">
                <Users className="w-5 h-5" />
                Similar Photographers in "{selectedCategory}"
              </CardTitle>
            </CardHeader>
            <CardContent className="p-6">
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {getPhotographersByCategory(selectedCategory).map((photographer) => (
                  <Card key={photographer.id} className="hover:shadow-lg transition-all duration-200">
                    <CardContent className="p-4">
                      <div className="flex items-center space-x-3">
                        <div className="relative">
                          <div className="w-12 h-12 rounded-lg overflow-hidden bg-gradient-to-br from-green-100 to-emerald-100 flex items-center justify-center">
                            <NextImage
                              src={photographer.image || "/placeholder.svg"}
                              alt={photographer.name}
                              width={48}
                              height={48}
                              className="object-cover"
                            />
                          </div>
                        </div>
                        <div className="flex-1 min-w-0">
                          <h4 className="font-medium text-gray-900 truncate">{photographer.name}</h4>
                          <p className="text-xs text-gray-600">{photographer.location}</p>
                          <div className="flex items-center space-x-2 mt-1">
                            <span className="text-xs text-gray-600">⭐ {photographer.rating}</span>
                            <span className="text-xs font-medium text-gray-900">{photographer.price}</span>
                          </div>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
              {getPhotographersByCategory(selectedCategory).length === 0 && (
                <div className="text-center py-8">
                  <p className="text-gray-500">No photographers found in this category.</p>
                </div>
              )}
            </CardContent>
          </Card>
        )}
      </div>
    </div>
  )
}

interface City {
  id: string;
  name: string;
  image: string;
  selected?: boolean;
}

interface Photographer {
  id: string;
  name: string;
  location: string;
  rating: number;
  reviews: number;
  price: string;
  image: string;
  tags: string[];
  categories: string[];
  description: string;
  contactInfo: {
    phone?: string;
    email?: string;
    website?: string;
  };
}

function CityManager() {
  const [cityName, setCityName] = useState("");
  const [cityImage, setCityImage] = useState<string | null>(null);
  const [isDragging, setIsDragging] = useState(false);
  const [searchTerm, setSearchTerm] = useState("");
  const fileInputRef = useRef<HTMLInputElement>(null);

  const [cities, setCities] = useState<City[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const [editId, setEditId] = useState<string | null>(null);
  const [editName, setEditName] = useState("");
  const [editImage, setEditImage] = useState<string | null>(null);
  const editFileInputRef = useRef<HTMLInputElement>(null);

  const [selectedCityForPhotographers, setSelectedCityForPhotographers] = useState<string | null>(null);
  const [photographers, setPhotographers] = useState<Photographer[]>([]);

  useEffect(() => {
    setLoading(true);
    Promise.all([
      fetch('/api/cities').then(res => res.json()),
      fetch('/api/photographers').then(res => res.json())
    ])
    .then(([citiesData, photographersData]) => {
      const normalized = (citiesData.cities || []).map((city: any) => ({
        ...city,
        id: city._id ? city._id.toString() : city.id
      }));
      setCities(normalized);
      const normalizedPhotographers = (photographersData.photographers || []).map((photographer: any) => ({
        ...photographer,
        id: photographer._id ? photographer._id.toString() : photographer.id
      }));
      setPhotographers(normalizedPhotographers);
      setLoading(false);
    })
    .catch(() => {
      setError('Failed to load cities');
      setLoading(false);
    });
  }, []);

  const handleFileUpload = (file: File) => {
    const reader = new FileReader();
    reader.onload = (e) => {
      setCityImage(e.target?.result as string);
    };
    reader.readAsDataURL(file);
  };

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(true);
  };

  const handleDragLeave = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
    const files = Array.from(e.dataTransfer.files);
    const imageFile = files.find((file) => file.type.startsWith("image/"));
    if (imageFile) {
      handleFileUpload(imageFile);
    }
  };

  const handleFileSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      handleFileUpload(file);
    }
  };

  const addCity = async () => {
    if (cityName.trim() && cityImage) {
      try {
        const res = await fetch('/api/cities', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ name: cityName.trim(), image: cityImage })
        });
        const data = await res.json();
        if (!res.ok) {
          alert(data.error || 'Failed to add city');
          return;
        }
        setCities([...cities, data]);
        setCityName("");
        setCityImage(null);
        if (fileInputRef.current) {
          fileInputRef.current.value = "";
        }
      } catch (err) {
        alert('Failed to add city');
      }
    }
  };

  const deleteCity = async (id: string) => {
    try {
      const res = await fetch('/api/cities', {
        method: 'DELETE',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ id }),
      });
      if (!res.ok) {
        const data = await res.json();
        alert(data.error || 'Failed to delete city');
        return;
      }
      // Refresh the list from backend
      const refreshed = await fetch('/api/cities').then(res => res.json());
      setCities((refreshed.cities || []).map((city: any) => ({
        ...city,
        id: city._id ? city._id.toString() : city.id
      })));
    } catch (err) {
      alert('Failed to delete city');
    }
  };

  const filteredCities = cities.filter((city) =>
    city.name.toLowerCase().includes(searchTerm.toLowerCase()),
  );

  const startEdit = (city: City) => {
    setEditId(city.id);
    setEditName(city.name);
    setEditImage(city.image);
  };

  const cancelEdit = () => {
    setEditId(null);
    setEditName("");
    setEditImage(null);
    if (editFileInputRef.current) editFileInputRef.current.value = "";
  };

  const handleEditFileSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (ev) => {
        setEditImage(ev.target?.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  const saveEdit = async () => {
    if (!editName.trim() || !editImage) return;
    if (cities.some(city => city.id !== editId && city.name.trim().toLowerCase() === editName.trim().toLowerCase())) {
      alert("A city with this name already exists.");
      return;
    }
    try {
      const res = await fetch('/api/cities', {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ id: editId, name: editName.trim(), image: editImage })
      });
      const data = await res.json();
      if (!res.ok) {
        alert(data.error || 'Failed to update city');
        return;
      }
      // Refresh the list from backend
      const refreshed = await fetch('/api/cities').then(res => res.json());
      setCities((refreshed.cities || []).map((city: any) => ({
        ...city,
        id: city._id ? city._id.toString() : city.id
      })));
      cancelEdit();
    } catch (err) {
      alert('Failed to update city');
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-purple-50 p-4">
      <div className="max-w-6xl mx-auto space-y-8">
        <div className="text-center space-y-4">
          <div className="inline-flex items-center gap-3 bg-white/80 backdrop-blur-sm px-6 py-3 rounded-full shadow-lg">
            <Tag className="w-6 h-6 text-blue-600" />
            <h1 className="text-3xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
              Popular Search Cities
            </h1>
          </div>
          <p className="text-gray-600 max-w-2xl mx-auto">
            Manage and organize your popular search cities to help users find exactly what they're looking for
          </p>
        </div>
        <Card className="shadow-2xl border-0 bg-white/90 backdrop-blur-sm overflow-hidden">
          <CardHeader className="bg-gradient-to-r from-blue-500 to-purple-500 text-white">
            <CardTitle className="flex items-center gap-2">
              <Plus className="w-5 h-5" />
              Add New City
            </CardTitle>
          </CardHeader>
          <CardContent className="p-6 space-y-6">
            <div className="grid md:grid-cols-2 gap-6">
              <div className="space-y-3">
                <Label htmlFor="cityName" className="text-sm font-semibold text-gray-700">
                  City Name
                </Label>
                <Input
                  id="cityName"
                  type="text"
                  placeholder="Enter city name (e.g., Mumbai)"
                  value={cityName}
                  onChange={(e) => setCityName(e.target.value)}
                  className="h-12 border-gray-200 focus:border-blue-500 focus:ring-blue-500"
                />
              </div>
              <div className="space-y-3">
                <Label className="text-sm font-semibold text-gray-700">City Image</Label>
                <div
                  onDragOver={handleDragOver}
                  onDragLeave={handleDragLeave}
                  onDrop={handleDrop}
                  className={`relative border-2 border-dashed rounded-lg p-4 text-center transition-all duration-300 ${isDragging ? "border-blue-500 bg-blue-50 scale-105" : "border-gray-300 hover:border-blue-400 hover:bg-gray-50"}`}
                >
                  <input
                    ref={fileInputRef}
                    type="file"
                    accept="image/*"
                    onChange={handleFileSelect}
                    className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
                  />
                  {cityImage ? (
                    <div className="relative">
                      <div className="w-20 h-20 mx-auto rounded-lg overflow-hidden">
                        <NextImage
                          src={cityImage || "/placeholder.svg"}
                          alt="Preview"
                          width={80}
                          height={80}
                          className="object-cover"
                        />
                      </div>
                      <Button
                        type="button"
                        onClick={() => setCityImage(null)}
                        variant="outline"
                        size="sm"
                        className="mt-2 text-red-600 border-red-200 hover:bg-red-50 bg-transparent"
                      >
                        <X className="w-3 h-3 mr-1" />
                        Remove
                      </Button>
                    </div>
                  ) : (
                    <div className="space-y-2">
                      <Upload className="w-8 h-8 text-gray-400 mx-auto" />
                      <p className="text-sm text-gray-600">{isDragging ? "Drop image here" : "Click or drag image"}</p>
                    </div>
                  )}
                </div>
              </div>
            </div>
            <Button
              onClick={addCity}
              disabled={!cityName.trim() || !cityImage}
              className="w-full h-12 bg-gradient-to-r from-blue-500 to-purple-500 hover:from-blue-600 hover:to-purple-600 text-white font-semibold transition-all duration-200 transform hover:scale-[1.02] disabled:opacity-50 disabled:cursor-not-allowed"
            >
              <Plus className="w-5 h-5 mr-2" />
              Add City
            </Button>
          </CardContent>
        </Card>
        <Card className="shadow-2xl border-0 bg-white/90 backdrop-blur-sm">
          <CardHeader className="bg-gradient-to-r from-blue-500 to-purple-500 text-white">
            <div className="flex items-center justify-between">
              <CardTitle className="flex items-center gap-2">
                <ImageIcon className="w-5 h-5" />
                Existing Cities ({filteredCities.length})
              </CardTitle>
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-white/70 w-4 h-4" />
                <Input
                  type="text"
                  placeholder="Search cities..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="pl-10 h-9 bg-white/20 border-white/30 text-white placeholder:text-white/70 focus:bg-white/30"
                />
              </div>
            </div>
          </CardHeader>
          <CardContent className="p-6">
            {filteredCities.length === 0 ? (
              <div className="text-center py-12">
                <ImageIcon className="w-16 h-16 text-gray-300 mx-auto mb-4" />
                <p className="text-gray-500 text-lg">No cities found</p>
                <p className="text-gray-400">Add your first city to get started</p>
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {filteredCities.map((city) => {
                  const isEditing = editId === city.id;
                  return (
                    <Card
                      key={city.id}
                      className="group hover:shadow-xl transition-all duration-300 transform hover:scale-105 border-0 bg-gradient-to-br from-white to-gray-50"
                    >
                      <CardContent className="p-4 relative">
                        {city.selected && (
                          <span className="absolute top-2 right-2 z-10">
                            <CheckCircle className="w-6 h-6 text-green-500" />
                          </span>
                        )}
                        {isEditing ? (
                          <div className="mt-4 p-4 bg-gray-50 rounded-lg border">
                            <div className="flex flex-col md:flex-row gap-4 items-center w-full">
                              <Input
                                type="text"
                                value={editName}
                                onChange={e => setEditName(e.target.value)}
                                className="flex-1 h-10 text-base text-gray-900 px-3 py-2 border border-gray-300 rounded focus:border-blue-500 focus:ring-blue-500 bg-white"
                                placeholder="Edit city name"
                              />
                              <div className="flex items-center gap-2 w-full md:w-auto">
                                <input
                                  id={`edit-file-${city.id}`}
                                  ref={editFileInputRef}
                                  type="file"
                                  accept="image/*"
                                  onChange={handleEditFileSelect}
                                  className="hidden"
                                />
                                <label htmlFor={`edit-file-${city.id}`} className="inline-flex items-center justify-center w-10 h-10 bg-gray-100 border border-gray-300 rounded-full cursor-pointer hover:bg-gray-200 transition" title="Change image">
                                  <Upload className="w-5 h-5 text-gray-600" />
                                </label>
                              </div>
                            </div>
                            {editImage && (
                              <NextImage
                                src={editImage}
                                alt="Preview"
                                width={64}
                                height={64}
                                className="object-cover rounded border mt-4 mx-auto"
                              />
                            )}
                            <div className="flex gap-2 mt-4">
                              <Button onClick={saveEdit} className="bg-blue-600 text-white">Save</Button>
                              <Button onClick={cancelEdit} variant="outline">Cancel</Button>
                            </div>
                          </div>
                        ) : (
                          <>
                            <div className="flex items-center space-x-4">
                              <div className="relative">
                                <div className="w-16 h-16 rounded-xl overflow-hidden bg-gradient-to-br from-orange-100 to-red-100 flex items-center justify-center">
                                                            <NextImage
                            src={city.image || "/placeholder.svg"}
                            alt={city.name}
                            width={64}
                            height={64}
                            className="object-cover"
                          />
                                </div>
                              </div>
                              <div className="flex-1 min-w-0">
                                <h3 className="font-semibold text-gray-900 truncate">{city.name}</h3>
                              </div>
                              <div className="flex flex-col gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                                <Button
                                  variant="outline"
                                  size="sm"
                                  className="text-blue-600 border-blue-200 hover:bg-blue-50 bg-transparent"
                                  onClick={() => startEdit(city)}
                                >
                                  <Edit3 className="w-3 h-3" />
                                </Button>
                                <Button
                                  onClick={() => deleteCity(city.id)}
                                  variant="outline"
                                  size="sm"
                                  className="text-red-600 border-red-200 hover:bg-red-50 bg-transparent"
                                >
                                  <Trash2 className="w-3 h-3" />
                                </Button>
                                <Button
                                  variant={city.selected ? "success" : "outline"}
                                  className={`mr-2 ${city.selected ? 'bg-green-500 text-white' : ''}`}
                                  onClick={async () => {
                                    try {
                                      await fetch('/api/cities', {
                                        method: 'PATCH',
                                        headers: { 'Content-Type': 'application/json' },
                                        body: JSON.stringify({ id: city.id, selected: !city.selected })
                                      });
                                      // Refresh the list from backend
                                      const refreshed = await fetch('/api/cities').then(res => res.json());
                                      setCities((refreshed.cities || []).map((c: any) => ({
                                        ...c,
                                        id: c._id ? c._id.toString() : c.id
                                      })));
                                    } catch (err) {
                                      alert('Failed to update city selection');
                                    }
                                  }}
                                  title={city.selected ? "Selected for Home Page" : "Show on Home Page"}
                                >
                                  <CheckCircle className={city.selected ? "text-white" : "text-gray-400"} />
                                </Button>
                              </div>
                            </div>
                            {!isEditing && (
                              <div className="flex items-center space-x-4 mt-2">
                                <Button
                                  variant="outline"
                                  size="sm"
                                  className="text-orange-600 border-orange-200 hover:bg-orange-50 bg-transparent"
                                  onClick={() => setSelectedCityForPhotographers(selectedCityForPhotographers === city.name ? null : city.name)}
                                >
                                  View Photographers
                                </Button>
                              </div>
                            )}
                          </>
                        )}
                      </CardContent>
                    </Card>
                  );
                })}
              </div>
            )}
          </CardContent>
          {/* Similar Photographers by City */}
          {selectedCityForPhotographers && (
            <Card className="shadow-2xl border-0 bg-white/90 backdrop-blur-sm overflow-hidden mt-8">
              <CardHeader className="bg-gradient-to-r from-blue-500 to-purple-500 text-white">
                <CardTitle className="flex items-center gap-2">
                  <Users className="w-5 h-5" />
                  Photographers in "{selectedCityForPhotographers}"
                </CardTitle>
              </CardHeader>
              <CardContent className="p-6">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                  {photographers.filter(p => p.location && p.location.toLowerCase() === selectedCityForPhotographers.toLowerCase()).map((photographer) => (
                    <Card key={photographer.id} className="hover:shadow-lg transition-all duration-200">
                      <CardContent className="p-4">
                        <div className="flex items-center space-x-3">
                          <div className="relative">
                            <div className="w-12 h-12 rounded-lg overflow-hidden bg-gradient-to-br from-green-100 to-emerald-100 flex items-center justify-center">
                              <NextImage
                                src={photographer.image || "/placeholder.svg"}
                                alt={photographer.name}
                                width={48}
                                height={48}
                                className="object-cover"
                              />
                            </div>
                          </div>
                          <div className="flex-1 min-w-0">
                            <h4 className="font-medium text-gray-900 truncate">{photographer.name}</h4>
                            <p className="text-xs text-gray-600">{photographer.location}</p>
                            <div className="flex items-center space-x-2 mt-1">
                              <span className="text-xs text-gray-600">⭐ {photographer.rating}</span>
                              <span className="text-xs font-medium text-gray-900">{photographer.price}</span>
                            </div>
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  ))}
                </div>
                {photographers.filter(p => p.location && p.location.toLowerCase() === selectedCityForPhotographers.toLowerCase()).length === 0 && (
                  <div className="text-center py-8">
                    <p className="text-gray-500">No photographers found in this city.</p>
                  </div>
                )}
              </CardContent>
            </Card>
          )}
        </Card>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <Card className="bg-gradient-to-br from-blue-500 to-blue-600 text-white border-0">
            <CardContent className="p-6 text-center">
              <div className="text-3xl font-bold">{cities.length}</div>
              <div className="text-blue-100">Total Cities</div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}

function PhotographerManager() {
  const [photographerName, setPhotographerName] = useState("");
  const [photographerLocation, setPhotographerLocation] = useState("");
  const [photographerRating, setPhotographerRating] = useState(0);
  const [photographerReviews, setPhotographerReviews] = useState(0);
  const [photographerPrice, setPhotographerPrice] = useState("");
  const [photographerImage, setPhotographerImage] = useState<string | null>(null);
  const [photographerTags, setPhotographerTags] = useState<string[]>([]);
  const [photographerCategories, setPhotographerCategories] = useState<string[]>([]);
  const [photographerDescription, setPhotographerDescription] = useState("");
  const [photographerContactInfo, setPhotographerContactInfo] = useState({
    phone: "",
    email: "",
    website: ""
  });
  const [isDragging, setIsDragging] = useState(false);
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const [photographers, setPhotographers] = useState<Photographer[]>([]);
  const [categories, setCategories] = useState<Category[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const [editId, setEditId] = useState<string | null>(null);
  const [editName, setEditName] = useState("");
  const [editLocation, setEditLocation] = useState("");
  const [editRating, setEditRating] = useState(0);
  const [editReviews, setEditReviews] = useState(0);
  const [editPrice, setEditPrice] = useState("");
  const [editImage, setEditImage] = useState<string | null>(null);
  const [editTags, setEditTags] = useState<string[]>([]);
  const [editCategories, setEditCategories] = useState<string[]>([]);
  const [editDescription, setEditDescription] = useState("");
  const [editContactInfo, setEditContactInfo] = useState({
    phone: "",
    email: "",
    website: ""
  });
  const editFileInputRef = useRef<HTMLInputElement>(null);

  // Fetch photographers and categories from MongoDB on mount
  useEffect(() => {
    setLoading(true);
    Promise.all([
      fetch('/api/photographers').then(res => res.json()),
      fetch('/api/categories').then(res => res.json())
    ])
    .then(([photographersData, categoriesData]) => {
      const normalizedPhotographers = (photographersData.photographers || []).map((photographer: any) => ({
        ...photographer,
        id: photographer._id ? photographer._id.toString() : photographer.id
      }));
      const normalizedCategories = (categoriesData.categories || []).map((cat: any) => ({
        ...cat,
        id: cat._id ? cat._id.toString() : cat.id
      }));
      setPhotographers(normalizedPhotographers);
      setCategories(normalizedCategories);
      setLoading(false);
    })
    .catch(() => {
      setError('Failed to load photographers');
      setLoading(false);
    });
  }, []);

  const handleFileUpload = (file: File) => {
    const reader = new FileReader();
    reader.onload = (e) => {
      setPhotographerImage(e.target?.result as string);
    };
    reader.readAsDataURL(file);
  };

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(true);
  };

  const handleDragLeave = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
    const files = Array.from(e.dataTransfer.files);
    const imageFile = files.find((file) => file.type.startsWith("image/"));
    if (imageFile) {
      handleFileUpload(imageFile);
    }
  };

  const handleFileSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      handleFileUpload(file);
    }
  };

  const addPhotographer = async () => {
    if (photographerName.trim() && photographerLocation.trim() && photographerImage) {
      try {
        const res = await fetch('/api/photographers', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            name: photographerName.trim(),
            location: photographerLocation.trim(),
            rating: photographerRating,
            reviews: photographerReviews,
            price: photographerPrice,
            image: photographerImage,
            tags: photographerTags,
            categories: photographerCategories,
            description: photographerDescription,
            contactInfo: photographerContactInfo
          })
        });
        const data = await res.json();
        if (!res.ok) {
          alert(data.error || 'Failed to add photographer');
          return;
        }
        setPhotographers([...photographers, data]);
        // Reset form
        setPhotographerName("");
        setPhotographerLocation("");
        setPhotographerRating(0);
        setPhotographerReviews(0);
        setPhotographerPrice("");
        setPhotographerImage(null);
        setPhotographerTags([]);
        setPhotographerCategories([]);
        setPhotographerDescription("");
        setPhotographerContactInfo({ phone: "", email: "", website: "" });
        if (fileInputRef.current) {
          fileInputRef.current.value = "";
        }
      } catch (err) {
        alert('Failed to add photographer');
      }
    }
  };

  const deletePhotographer = async (id: string) => {
    try {
      const res = await fetch('/api/photographers', {
        method: 'DELETE',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ id }),
      });
      if (!res.ok) {
        const data = await res.json();
        alert(data.error || 'Failed to delete photographer');
        return;
      }
      // Refresh the list from backend
      const refreshed = await fetch('/api/photographers').then(res => res.json());
      setPhotographers((refreshed.photographers || []).map((photographer: any) => ({
        ...photographer,
        id: photographer._id ? photographer._id.toString() : photographer.id
      })));
    } catch (err) {
      alert('Failed to delete photographer');
    }
  };

  const filteredPhotographers = photographers.filter((photographer) =>
    photographer.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    photographer.location.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const startEdit = (photographer: Photographer) => {
    setEditId(photographer.id);
    setEditName(photographer.name);
    setEditLocation(photographer.location);
    setEditRating(photographer.rating);
    setEditReviews(photographer.reviews);
    setEditPrice(photographer.price);
    setEditImage(photographer.image);
    setEditTags(photographer.tags);
    setEditCategories(photographer.categories);
    setEditDescription(photographer.description);
    setEditContactInfo(photographer.contactInfo);
  };

  const cancelEdit = () => {
    setEditId(null);
    setEditName("");
    setEditLocation("");
    setEditRating(0);
    setEditReviews(0);
    setEditPrice("");
    setEditImage(null);
    setEditTags([]);
    setEditCategories([]);
    setEditDescription("");
    setEditContactInfo({ phone: "", email: "", website: "" });
    if (editFileInputRef.current) editFileInputRef.current.value = "";
  };

  const handleEditFileSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (e) => {
        setEditImage(e.target?.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  const saveEdit = async () => {
    try {
      const res = await fetch('/api/photographers', {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          id: editId,
          name: editName,
          location: editLocation,
          rating: editRating,
          reviews: editReviews,
          price: editPrice,
          image: editImage,
          tags: editTags,
          categories: editCategories,
          description: editDescription,
          contactInfo: editContactInfo
        })
      });
      if (!res.ok) {
        const data = await res.json();
        alert(data.error || 'Failed to update photographer');
        return;
      }
      // Refresh the list from backend
      const refreshed = await fetch('/api/photographers').then(res => res.json());
      setPhotographers((refreshed.photographers || []).map((photographer: any) => ({
        ...photographer,
        id: photographer._id ? photographer._id.toString() : photographer.id
      })));
      cancelEdit();
    } catch (err) {
      alert('Failed to update photographer');
    }
  };

  const handleCategoryClick = (categoryName: string) => {
    setSelectedCategory(selectedCategory === categoryName ? null : categoryName);
  };

  const getPhotographersByCategory = (categoryName: string) => {
    return photographers.filter(photographer => 
      photographer.categories.includes(categoryName)
    );
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold text-gray-900">Photographers Management</h2>
          <p className="text-gray-600">Add and manage photographers in your platform</p>
        </div>
      </div>

      {/* Add New Photographer Form */}
      <Card className="shadow-xl border-0 bg-white/80 backdrop-blur-sm">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Plus className="w-5 h-5 text-green-600" />
            Add New Photographer
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-4">
              <div>
                <Label htmlFor="name">Photographer Name</Label>
                <Input
                  id="name"
                  value={photographerName}
                  onChange={(e) => setPhotographerName(e.target.value)}
                  placeholder="Enter photographer name"
                  className="mt-1"
                />
              </div>
              <div>
                <Label htmlFor="location">Location</Label>
                <Input
                  id="location"
                  value={photographerLocation}
                  onChange={(e) => setPhotographerLocation(e.target.value)}
                  placeholder="Enter location"
                  className="mt-1"
                />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <Label htmlFor="rating">Rating</Label>
                  <Input
                    id="rating"
                    type="number"
                    min="0"
                    max="5"
                    step="0.1"
                    value={photographerRating}
                    onChange={(e) => setPhotographerRating(parseFloat(e.target.value) || 0)}
                    placeholder="4.5"
                    className="mt-1"
                  />
                </div>
                <div>
                  <Label htmlFor="reviews">Reviews</Label>
                  <Input
                    id="reviews"
                    type="number"
                    min="0"
                    value={photographerReviews}
                    onChange={(e) => setPhotographerReviews(parseInt(e.target.value) || 0)}
                    placeholder="100"
                    className="mt-1"
                  />
                </div>
              </div>
              <div>
                <Label htmlFor="price">Price</Label>
                <Input
                  id="price"
                  value={photographerPrice}
                  onChange={(e) => setPhotographerPrice(e.target.value)}
                  placeholder="₹50,000"
                  className="mt-1"
                />
              </div>
            </div>

            <div className="space-y-4">
              <div>
                <Label>Photographer Image</Label>
                <div
                  onDragOver={handleDragOver}
                  onDragLeave={handleDragLeave}
                  onDrop={handleDrop}
                  className={`relative border-2 border-dashed rounded-xl p-6 text-center transition-all duration-300 mt-1 ${
                    isDragging
                      ? "border-green-500 bg-green-50 scale-105"
                      : "border-gray-300 hover:border-green-400 hover:bg-gray-50"
                  }`}
                >
                  <input
                    ref={fileInputRef}
                    type="file"
                    accept="image/*"
                    onChange={handleFileSelect}
                    className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
                  />
                  <div className="space-y-4">
                    <div className="mx-auto w-12 h-12 bg-green-100 rounded-full flex items-center justify-center">
                      <ImageIcon className="w-6 h-6 text-green-600" />
                    </div>
                    <div>
                      <p className="text-sm font-semibold text-gray-900">
                        {isDragging ? "Drop image here" : "Drag & drop image"}
                      </p>
                      <p className="text-gray-500 text-xs">or click to browse</p>
                    </div>
                  </div>
                </div>
              </div>

              <div>
                <Label htmlFor="description">Description</Label>
                <Textarea
                  id="description"
                  value={photographerDescription}
                  onChange={(e) => setPhotographerDescription(e.target.value)}
                  placeholder="Enter photographer description"
                  className="mt-1"
                  rows={3}
                />
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <Label>Categories</Label>
              <div className="mt-2 space-y-2 max-h-32 overflow-y-auto">
                {categories.map((category) => (
                  <label key={category.id} className="flex items-center space-x-2">
                    <input
                      type="checkbox"
                      checked={photographerCategories.includes(category.name)}
                      onChange={(e) => {
                        if (e.target.checked) {
                          setPhotographerCategories([...photographerCategories, category.name]);
                        } else {
                          setPhotographerCategories(photographerCategories.filter(c => c !== category.name));
                        }
                      }}
                      className="rounded border-gray-300 text-green-600 focus:ring-green-500"
                    />
                    <span className="text-sm text-gray-700">{category.name}</span>
                  </label>
                ))}
              </div>
            </div>

            <div>
              <Label htmlFor="tags">Tags (comma separated)</Label>
              <Input
                id="tags"
                value={photographerTags.join(', ')}
                onChange={(e) => setPhotographerTags(e.target.value.split(',').map(tag => tag.trim()).filter(tag => tag))}
                placeholder="Professional, Creative, Wedding Expert"
                className="mt-1"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div>
              <Label htmlFor="phone">Phone</Label>
              <Input
                id="phone"
                value={photographerContactInfo.phone}
                onChange={(e) => setPhotographerContactInfo({...photographerContactInfo, phone: e.target.value})}
                placeholder="+91 98765 43210"
                className="mt-1"
              />
            </div>
            <div>
              <Label htmlFor="email">Email</Label>
              <Input
                id="email"
                type="email"
                value={photographerContactInfo.email}
                onChange={(e) => setPhotographerContactInfo({...photographerContactInfo, email: e.target.value})}
                placeholder="photographer@example.com"
                className="mt-1"
              />
            </div>
            <div>
              <Label htmlFor="website">Website</Label>
              <Input
                id="website"
                value={photographerContactInfo.website}
                onChange={(e) => setPhotographerContactInfo({...photographerContactInfo, website: e.target.value})}
                placeholder="https://example.com"
                className="mt-1"
              />
            </div>
          </div>

          <Button
            onClick={addPhotographer}
            disabled={!photographerName || !photographerLocation || !photographerImage}
            className="w-full bg-green-600 hover:bg-green-700 text-white"
          >
            <Plus className="w-4 h-4 mr-2" />
            Add Photographer
          </Button>
        </CardContent>
      </Card>

      {/* Search and Filter */}
      <div className="flex flex-col sm:flex-row gap-4">
        <div className="flex-1">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
            <Input
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              placeholder="Search photographers by name or location..."
              className="pl-10"
            />
          </div>
        </div>
      </div>

      {/* Photographers List */}
      <Card className="shadow-xl border-0 bg-white/80 backdrop-blur-sm">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Users className="w-5 h-5 text-green-600" />
            Photographers ({filteredPhotographers.length})
          </CardTitle>
        </CardHeader>
        <CardContent>
          {loading ? (
            <div className="text-center py-8">
              <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-green-600 mx-auto"></div>
              <p className="text-gray-500 mt-2">Loading photographers...</p>
            </div>
          ) : error ? (
            <div className="text-center py-8">
              <p className="text-red-500">{error}</p>
            </div>
          ) : filteredPhotographers.length === 0 ? (
            <div className="text-center py-8">
              <p className="text-gray-500">No photographers found.</p>
            </div>
          ) : (
            <div className="space-y-4">
              {filteredPhotographers.map((photographer) => (
                <Card key={photographer.id} className="group hover:shadow-lg transition-all duration-200">
                  <CardContent className="p-6">
                    {editId === photographer.id ? (
                      <div className="space-y-4">
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                          <div>
                            <Label>Name</Label>
                            <Input
                              value={editName}
                              onChange={(e) => setEditName(e.target.value)}
                              className="mt-1"
                            />
                          </div>
                          <div>
                            <Label>Location</Label>
                            <Input
                              value={editLocation}
                              onChange={(e) => setEditLocation(e.target.value)}
                              className="mt-1"
                            />
                          </div>
                        </div>
                        <div className="grid grid-cols-2 gap-4">
                          <div>
                            <Label>Rating</Label>
                            <Input
                              type="number"
                              min="0"
                              max="5"
                              step="0.1"
                              value={editRating}
                              onChange={(e) => setEditRating(parseFloat(e.target.value) || 0)}
                              className="mt-1"
                            />
                          </div>
                          <div>
                            <Label>Reviews</Label>
                            <Input
                              type="number"
                              min="0"
                              value={editReviews}
                              onChange={(e) => setEditReviews(parseInt(e.target.value) || 0)}
                              className="mt-1"
                            />
                          </div>
                        </div>
                        <div>
                          <Label>Price</Label>
                          <Input
                            value={editPrice}
                            onChange={(e) => setEditPrice(e.target.value)}
                            className="mt-1"
                          />
                        </div>
                        <div>
                          <Label>Description</Label>
                          <Textarea
                            value={editDescription}
                            onChange={(e) => setEditDescription(e.target.value)}
                            className="mt-1"
                            rows={2}
                          />
                        </div>
                        <div className="flex gap-2">
                          <Button onClick={saveEdit} className="bg-green-600 hover:bg-green-700">
                            <Check className="w-4 h-4 mr-2" />
                            Save
                          </Button>
                          <Button onClick={cancelEdit} variant="outline">
                            <X className="w-4 h-4 mr-2" />
                            Cancel
                          </Button>
                        </div>
                      </div>
                    ) : (
                      <>
                        <div className="flex items-center space-x-4">
                          <div className="relative">
                            <div className="w-16 h-16 rounded-xl overflow-hidden bg-gradient-to-br from-green-100 to-emerald-100 flex items-center justify-center">
                              <NextImage
                                src={photographer.image || "/placeholder.svg"}
                                alt={photographer.name}
                                width={64}
                                height={64}
                                className="object-cover"
                              />
                            </div>
                          </div>
                          <div className="flex-1 min-w-0">
                            <h3 className="font-semibold text-gray-900 truncate">{photographer.name}</h3>
                            <p className="text-sm text-gray-600">{photographer.location}</p>
                            <div className="flex items-center space-x-4 mt-1">
                              <span className="text-sm text-gray-600">⭐ {photographer.rating} ({photographer.reviews} reviews)</span>
                              <span className="text-sm font-medium text-gray-900">{photographer.price}</span>
                            </div>
                            {photographer.categories.length > 0 && (
                              <div className="flex flex-wrap gap-1 mt-2">
                                {photographer.categories.map((category, index) => (
                                  <Badge
                                    key={index}
                                    variant="outline"
                                    className="text-xs bg-orange-50 text-orange-700 border-orange-200 cursor-pointer hover:bg-orange-100"
                                    onClick={() => handleCategoryClick(category)}
                                  >
                                    {category}
                                  </Badge>
                                ))}
                              </div>
                            )}
                          </div>
                          <div className="flex flex-col gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                            <Button
                              variant="outline"
                              size="sm"
                              className="text-blue-600 border-blue-200 hover:bg-blue-50 bg-transparent"
                              onClick={() => startEdit(photographer)}
                            >
                              <Edit3 className="w-3 h-3" />
                            </Button>
                            <Button
                              onClick={() => deletePhotographer(photographer.id)}
                              variant="outline"
                              size="sm"
                              className="text-red-600 border-red-200 hover:bg-red-50 bg-transparent"
                            >
                              <Trash2 className="w-3 h-3" />
                            </Button>
                          </div>
                        </div>
                      </>
                    )}
                  </CardContent>
                </Card>
              ))}
            </div>
          )}
        </CardContent>
      </Card>

      {/* Similar Photographers by Category */}
      {selectedCategory && (
        <Card className="shadow-xl border-0 bg-white/80 backdrop-blur-sm">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Tag className="w-5 h-5 text-orange-600" />
              Similar Photographers in "{selectedCategory}"
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {getPhotographersByCategory(selectedCategory).map((photographer) => (
                <Card key={photographer.id} className="hover:shadow-lg transition-all duration-200">
                  <CardContent className="p-4">
                    <div className="flex items-center space-x-3">
                      <div className="relative">
                        <div className="w-12 h-12 rounded-lg overflow-hidden bg-gradient-to-br from-green-100 to-emerald-100 flex items-center justify-center">
                          <NextImage
                            src={photographer.image || "/placeholder.svg"}
                            alt={photographer.name}
                            width={48}
                            height={48}
                            className="object-cover"
                          />
                        </div>
                      </div>
                      <div className="flex-1 min-w-0">
                        <h4 className="font-medium text-gray-900 truncate">{photographer.name}</h4>
                        <p className="text-xs text-gray-600">{photographer.location}</p>
                        <div className="flex items-center space-x-2 mt-1">
                          <span className="text-xs text-gray-600">⭐ {photographer.rating}</span>
                          <span className="text-xs font-medium text-gray-900">{photographer.price}</span>
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </CardContent>
        </Card>
      )}

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <Card className="bg-gradient-to-br from-green-500 to-green-600 text-white border-0">
          <CardContent className="p-6 text-center">
            <div className="text-3xl font-bold">{photographers.length}</div>
            <div className="text-green-100">Total Photographers</div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}

const contentMap: Record<string, JSX.Element> = {
  dashboard: (
    <div>
      <h2 className="text-2xl font-bold mb-4">Dashboard Overview</h2>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="bg-white rounded-xl shadow p-6">
          <h3 className="font-semibold text-lg mb-2">Quick Stats</h3>
          <p className="text-gray-500">Show some quick stats here...</p>
        </div>
        <div className="bg-white rounded-xl shadow p-6">
          <h3 className="font-semibold text-lg mb-2">Recent Activity</h3>
          <p className="text-gray-500">Show recent admin activity here...</p>
        </div>
      </div>
    </div>
  ),
  users: (
    <div>
      <h2 className="text-2xl font-bold mb-4">User Management</h2>
      <div className="bg-white rounded-xl shadow p-6">
        <p className="text-gray-500">Manage users here...</p>
      </div>
    </div>
  ),
  orders: (
    <div>
      <h2 className="text-2xl font-bold mb-4">Orders</h2>
      <div className="bg-white rounded-xl shadow p-6">
        <p className="text-gray-500">View and manage orders here...</p>
      </div>
    </div>
  ),
  reports: (
    <div>
      <h2 className="text-2xl font-bold mb-4">Reports</h2>
      <div className="bg-white rounded-xl shadow p-6">
        <p className="text-gray-500">View reports and analytics here...</p>
      </div>
    </div>
  ),
  settings: (
    <div>
      <h2 className="text-2xl font-bold mb-4">Settings</h2>
      <div className="bg-white rounded-xl shadow p-6">
        <p className="text-gray-500">Configure admin settings here...</p>
      </div>
    </div>
  ),
  heroimg: <HeroImageManager />,
  categories: <CategoryManager />,
  cities: <CityManager />,
  photographers: <PhotographerManager />,
};

export default function AdminDashboard() {
  const [active, setActive] = useState("dashboard");

  return (
    <div className="min-h-screen bg-gray-100 flex">
      {/* Sidebar */}
      <aside className="w-64 bg-white shadow-lg flex-shrink-0 hidden md:flex flex-col">
        <div className="h-20 flex items-center justify-center border-b border-gray-200">
          <span className="text-xl font-bold tracking-wide text-blue-600">Admin Panel</span>
        </div>
        <nav className="flex-1 py-6">
          <ul className="space-y-2">
            {menuItems.map((item) => (
              <li key={item.key}>
                <button
                  className={`flex items-center w-full px-6 py-3 rounded-lg transition-colors font-medium text-gray-700 hover:bg-blue-50 hover:text-blue-600 focus:outline-none ${
                    active === item.key ? "bg-blue-100 text-blue-700 shadow" : ""
                  }`}
                  onClick={() => {
                    setActive(item.key);
                  }}
                >
                  {item.icon}
                  {item.label}
                </button>
              </li>
            ))}
          </ul>
        </nav>
      </aside>
      {/* Responsive sidebar for tablet */}
      <aside className="w-20 bg-white shadow-lg flex-shrink-0 flex md:hidden flex-col">
        <div className="h-20 flex items-center justify-center border-b border-gray-200">
          <span className="text-xl font-bold text-blue-600">A</span>
        </div>
        <nav className="flex-1 py-6">
          <ul className="space-y-2">
            {menuItems.map((item) => (
              <li key={item.key}>
                <button
                  className={`flex items-center justify-center w-full px-0 py-3 rounded-lg transition-colors font-medium text-gray-700 hover:bg-blue-50 hover:text-blue-600 focus:outline-none ${
                    active === item.key ? "bg-blue-100 text-blue-700 shadow" : ""
                  }`}
                  onClick={() => {
                    setActive(item.key);
                  }}
                  title={item.label}
                >
                  {item.icon}
                </button>
              </li>
            ))}
          </ul>
        </nav>
      </aside>
      {/* Main Content */}
      <main className="flex-1 p-8 md:p-12">
        <div className="max-w-5xl mx-auto">
          {contentMap[active]}
        </div>
      </main>
    </div>
  );
} 