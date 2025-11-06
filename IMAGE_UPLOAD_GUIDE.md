# Multiple Image Upload Feature - Implementation Guide

This document describes the complete multiple image upload system implemented across the MERN stack for product management.

## Overview

The system allows admins to upload multiple product images through the admin panel, stores them on the backend server, and displays them in an interactive carousel on the client-side product details page.

## Architecture

### Backend (Express + Multer)

#### 1. File Storage Structure
```
backend/
├── uploads/                    # Uploaded images directory
│   ├── .gitkeep               # Ensures folder is tracked
│   └── [timestamp]-[random].jpg  # Uploaded files
└── src/
    ├── middlewares/
    │   └── upload.js          # Multer configuration
    ├── controllers/
    │   └── productController.js  # File handling logic
    └── routes/
        └── productRoutes.js   # Routes with upload middleware
```

#### 2. Upload Middleware (`src/middlewares/upload.js`)
- **Storage**: Disk storage in `backend/uploads/` folder
- **Filename**: `{timestamp}-{random}{extension}` format
- **File Filter**: Only images (jpeg, jpg, png, gif, webp)
- **Size Limit**: 5MB per file
- **Multiple Files**: Supports up to 10 images per product

#### 3. API Endpoints

**Create Product with Images**
```
POST /api/products
Headers: Authorization: Bearer {admin-token}
Content-Type: multipart/form-data
Body:
  - images: File[] (multiple files)
  - title: string
  - slug: string
  - category: string
  - price: number
  - stock: number
  - shortDesc: string
  - longDesc: string
  - tags: string (comma-separated)
```

**Update Product with Images**
```
PUT /api/products/:id
Headers: Authorization: Bearer {admin-token}
Content-Type: multipart/form-data
Body:
  - images: File[] (new images to add)
  - keepImages: string (comma-separated paths of existing images to keep)
  - [other product fields]
```

**Delete Specific Images**
```
DELETE /api/products/:id/images
Headers: Authorization: Bearer {admin-token}
Content-Type: application/json
Body:
  {
    "images": ["/uploads/image1.jpg", "/uploads/image2.jpg"]
  }
```

**Serve Static Images**
```
GET /uploads/{filename}
Returns: Image file
```

#### 4. Controller Logic

**createProduct**:
- Accepts file uploads via `req.files`
- Maps files to `/uploads/{filename}` paths
- Stores paths in MongoDB images array
- Falls back to URL string input if no files

**updateProduct**:
- Accepts new file uploads
- Merges with existing images if `keepImages` provided
- Deletes old images from filesystem if replaced
- Updates database with new image array

**deleteProduct**:
- Deletes product from database
- Removes all associated image files from filesystem

**deleteProductImages**:
- Removes specific images from filesystem
- Updates product's images array in database

### Admin Panel (React + Vite)

#### 1. Products Management (`admin/src/pages/Products.jsx`)

**Features**:
- File input with drag & drop UI
- Image preview grid (4 columns)
- Delete button on each preview (hover to show)
- Supports multiple file selection
- FormData submission for multipart uploads
- Keeps existing images when adding new ones

**State Management**:
```javascript
const [imageFiles, setImageFiles] = useState([]);     // New files to upload
const [imagePreviews, setImagePreviews] = useState([]); // Preview URLs (mix of URLs and data URLs)
```

**Image Upload Flow**:
1. User selects files → `handleImageChange()` triggered
2. Files added to `imageFiles` state
3. FileReader creates data URLs for previews → added to `imagePreviews`
4. On save → Creates FormData with all product fields + files
5. Sends POST/PUT request with `Content-Type: multipart/form-data`

**Image Deletion**:
- **New images** (data URLs): Remove from state only
- **Existing images** (server paths): Call DELETE API + remove from state
- Updates form.images to exclude deleted paths

**Display**:
- Product cards show first image with backend URL handling
- Grid layout with image preview and delete buttons
- Visual feedback on hover

### Client (React + Vite + Swiper)

#### 1. Product Details Page (`client/src/pages/ProductDetails.jsx`)

**Features**:
- Main image carousel with navigation arrows
- Pagination dots
- Thumbnail gallery (4 images per view)
- Click thumbnail to change main image
- Smooth transitions
- Responsive design

**Swiper Configuration**:
```javascript
// Main Swiper
<Swiper
  modules={[Navigation, Pagination, Thumbs]}
  navigation
  pagination={{ clickable: true }}
  thumbs={{ swiper: thumbsSwiper }}
>
  {product.images.map(...)} // Display all images
</Swiper>

// Thumbnail Swiper
<Swiper
  onSwiper={setThumbsSwiper}
  spaceBetween={10}
  slidesPerView={4}
  watchSlidesProgress
>
  {product.images.map(...)} // Clickable thumbnails
</Swiper>
```

**Image URL Handling**:
```javascript
const API_BASE_URL = import.meta.env.VITE_API_URL.replace('/api', '');
const imageUrl = img.startsWith('/uploads/') 
  ? `${API_BASE_URL}${img}`  // Backend uploaded images
  : img;                      // External URLs
```

#### 2. Product Card Component (`client/src/components/ProductCard.jsx`)

Updated to display uploaded images with proper URL handling on shop page.

## Environment Configuration

### Backend (`.env`)
```env
PORT=5000
MONGODB_URI=mongodb://localhost:27017/ecommerce
JWT_SECRET=your_secret_key
```

### Admin (`.env`)
```env
VITE_API_URL=http://localhost:5000/api
```

### Client (`.env`)
```env
VITE_API_URL=http://localhost:5000/api
```

## Database Schema

```javascript
// Product Model
{
  title: String,
  slug: String,
  category: { type: String, enum: ['cosmetics', 'food'] },
  price: Number,
  stock: Number,
  images: [{ type: String }],  // Array of image paths or URLs
  shortDesc: String,
  longDesc: String,
  tags: [String],
  rating: Number,
  createdAt: Date
}
```

## Security Considerations

1. **File Type Validation**: Only image MIME types allowed
2. **File Size Limit**: 5MB per file
3. **Admin Authentication**: All upload endpoints protected with `protectAdmin` middleware
4. **Path Traversal Prevention**: Filenames generated with timestamp + random string
5. **Unique Filenames**: Prevents overwriting existing files

## Testing the Feature

### 1. Start the Backend
```bash
cd backend
npm run dev
```

### 2. Start the Admin Panel
```bash
cd admin
npm run dev
```

### 3. Start the Client
```bash
cd client
npm run dev
```

### 4. Test Upload Flow

**Admin Panel** (http://localhost:5173 - admin):
1. Login with admin credentials
2. Go to Products page
3. Click "+ New Product"
4. Fill in product details
5. Click upload area or drag images
6. See image previews appear
7. Click "Save Product"
8. Verify images appear in product card

**Client** (http://localhost:5173 - client):
1. Navigate to shop page
2. Click on product with uploaded images
3. See image carousel with navigation
4. Click thumbnails to change main image
5. Verify all images display correctly

### 5. Test Update Flow

**Admin Panel**:
1. Click "Edit" on existing product
2. See existing images in preview grid
3. Hover and click × to remove an image
4. Add new images via upload
5. Click "Save Product"
6. Verify updated images

### 6. Test Delete Flow

**Admin Panel**:
1. Click "Delete" on a product
2. Confirm deletion
3. Check `backend/uploads/` folder
4. Verify image files are deleted

## File Structure Summary

```
backend/
├── uploads/                    # Image storage
│   └── .gitkeep
├── src/
│   ├── middlewares/
│   │   └── upload.js          # ✅ NEW: Multer config
│   ├── controllers/
│   │   └── productController.js  # ✅ UPDATED: File handling
│   ├── routes/
│   │   └── productRoutes.js   # ✅ UPDATED: Upload middleware
│   └── server.js              # ✅ UPDATED: Static file serving

admin/
└── src/
    └── pages/
        └── Products.jsx        # ✅ UPDATED: Upload UI

client/
└── src/
    ├── pages/
    │   └── ProductDetails.jsx # ✅ UPDATED: Carousel
    └── components/
        └── ProductCard.jsx     # ✅ UPDATED: Image URLs
```

## Dependencies

### Backend
- `multer`: ^1.4.5-lts.1 (already installed)

### Client & Admin
- `swiper`: ^12.0.3 (already installed)

## Troubleshooting

### Images Not Displaying
- Check `VITE_API_URL` in `.env` files
- Verify backend is serving static files from `/uploads`
- Check browser console for CORS errors
- Ensure image paths start with `/uploads/`

### Upload Fails
- Verify file size < 5MB
- Check file type is image
- Ensure admin authentication token is valid
- Check backend console for Multer errors

### Images Not Deleted
- Verify admin permissions
- Check file exists in `backend/uploads/`
- Check console for filesystem errors

## Next Steps / Enhancements

1. **Image Optimization**: Add sharp/jimp for resizing/compression
2. **Cloud Storage**: Integrate AWS S3 or Cloudinary
3. **Image Validation**: Check dimensions, aspect ratio
4. **Bulk Upload**: Drag & drop multiple products
5. **Image Editing**: Crop, rotate, filters in admin panel
6. **CDN Integration**: Serve images via CDN for better performance
7. **Lazy Loading**: Implement progressive image loading
8. **Zoom Feature**: Add image zoom on product details page

## Credits

Implemented as part of the "All Natural" e-commerce redesign project.
