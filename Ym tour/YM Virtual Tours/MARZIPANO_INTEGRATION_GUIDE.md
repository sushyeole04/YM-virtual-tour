# 🎯 Marzipano 360° Virtual Tour Integration Guide

## 📁 Current Project Structure

```
YM Virtual Tours/
├── frontend/
│   ├── virtual-tour-360.html  ← NEW! Main 360° tour page
│   ├── index.html
│   ├── about.html
│   └── ... (other pages)
└── marzipano/
    ├── library/
    │   └── app-files/
    │       ├── index.html
    │       ├── data.js
    │       ├── index.js
    │       ├── style.css
    │       ├── tiles/
    │       └── vendor/
    ├── cs lab1/
    ├── main building/
    ├── garden/
    ├── ground/
    ├── cafe/
    ├── admin office/
    ├── hod/
    ├── student parking/
    └── staff parking/
```

## ✅ What Has Been Implemented

### 1. **Main Virtual Tour Page** (`virtual-tour-360.html`)
- **Location**: `frontend/virtual-tour-360.html`
- **Features**:
  - Grid layout showing all 10 campus locations
  - Beautiful gradient cards with icons
  - Modal popup for 360° tours
  - Responsive design
  - Smooth animations
  - ESC key to close
  - Click outside to close

### 2. **Tour Locations Available**
1. 📚 **Library** - Extensive collection
2. 💻 **CS Lab** - Computer Science laboratory
3. 🏢 **Main Building** - Administrative center
4. 🌳 **Garden** - Green spaces
5. 🏃 **Sports Ground** - Athletic facilities
6. 🍽️ **Cafeteria** - Dining area
7. 👔 **Admin Office** - Administrative services
8. 🎓 **HOD Office** - Department heads
9. 🅿️ **Student Parking** - Student vehicles
10. 🚗 **Staff Parking** - Faculty parking

## 🚀 How It Works

### Technical Implementation

```javascript
function openTour(location, title) {
    // Opens the Marzipano tour in an iframe modal
    iframe.src = `../marzipano/${location}/app-files/index.html`;
}
```

The system:
1. User clicks on a location card
2. Modal opens with fullscreen iframe
3. Loads the specific Marzipano tour
4. User can navigate the 360° panorama
5. Close button or ESC key closes the modal

## 📝 How to Add More Tours

### Step 1: Export from Marzipano Tool
1. Capture 360° panorama photos
2. Use Marzipano Tool to create tour
3. Export the tour

### Step 2: Add to Project
```bash
# Copy exported folder to marzipano directory
YM Virtual Tours/marzipano/new-location/
```

### Step 3: Add Card to HTML
```html
<div class="tour-card" onclick="openTour('new-location', 'Location Name')">
    <div class="tour-card-image">
        <i class="fas fa-icon-name"></i>
    </div>
    <div class="tour-card-content">
        <h3><i class="fas fa-icon-name"></i> Location Name</h3>
        <p>Description of the location</p>
        <span class="tour-badge">360° View Available</span>
    </div>
</div>
```

## 🔗 Integration with Existing Pages

### Update Navigation Links

Replace `virtual-tour.html` with `virtual-tour-360.html` in:

1. **index.html**:
```html
<a href="virtual-tour-360.html" class="btn btn-primary btn-lg">
    <i class="fas fa-vr-cardboard"></i> Start 360° Tour
</a>
```

2. **about.html**:
```html
<a href="virtual-tour-360.html" class="btn btn-outline btn-lg">
    <i class="fas fa-vr-cardboard"></i> Take Virtual Tour
</a>
```

3. **Navigation Menu** (all pages):
```html
<li><a href="virtual-tour-360.html">
    <i class="fas fa-vr-cardboard"></i> 360° Tour
</a></li>
```

## 🎨 Customization Options

### 1. Change Card Colors
```css
.tour-card-image {
    background: linear-gradient(135deg, #YOUR_COLOR_1, #YOUR_COLOR_2);
}
```

### 2. Add Custom Icons
Use Font Awesome icons:
```html
<i class="fas fa-flask"></i>        <!-- Chemistry Lab -->
<i class="fas fa-microscope"></i>   <!-- Biology Lab -->
<i class="fas fa-theater-masks"></i> <!-- Auditorium -->
```

### 3. Modify Modal Size
```css
.tour-modal-content {
    width: 95%;  /* Change width */
    height: 90%; /* Change height */
}
```

## 📱 Mobile Optimization

The page is fully responsive:
- **Desktop**: Grid layout with 3 columns
- **Tablet**: 2 columns
- **Mobile**: 1 column, fullscreen modal

## 🔧 Troubleshooting

### Issue: Tours not loading
**Solution**: Check file paths
```javascript
// Correct path from frontend/ to marzipano/
iframe.src = `../marzipano/${location}/app-files/index.html`;
```

### Issue: Modal not closing
**Solution**: Check JavaScript is loaded
```javascript
// Add to console to debug
console.log('Modal state:', modal.classList.contains('active'));
```

### Issue: Blank iframe
**Solution**: Verify Marzipano files exist
```bash
# Check if index.html exists
ls marzipano/library/app-files/index.html
```

## 🌟 Advanced Features (Optional)

### 1. Add Hotspots Between Tours
Edit `data.js` in each Marzipano tour to link locations:
```javascript
{
  "id": "link-to-library",
  "target": "../library/app-files/index.html",
  "text": "Go to Library"
}
```

### 2. Add Background Music
```javascript
const audio = new Audio('path/to/music.mp3');
audio.loop = true;
audio.play();
```

### 3. Add Tour Progress Tracker
```javascript
let toursVisited = [];
function trackVisit(location) {
    if (!toursVisited.includes(location)) {
        toursVisited.push(location);
        updateProgress();
    }
}
```

## 📊 Performance Tips

1. **Optimize Images**: Compress panorama tiles
2. **Lazy Load**: Load tours only when opened
3. **Cache**: Browser caches Marzipano files
4. **CDN**: Host large files on CDN (optional)

## 🎯 Next Steps

1. ✅ **Test all tours** - Click each location
2. ✅ **Update navigation** - Replace old links
3. ✅ **Add thumbnails** - Replace gradient with real images
4. ✅ **Test on mobile** - Ensure responsive
5. ✅ **Add analytics** - Track tour usage

## 📞 Support

For Marzipano documentation:
- Website: https://www.marzipano.net/
- GitHub: https://github.com/google/marzipano
- Tool: https://www.marzipano.net/tool/

## 🎉 Benefits of This Implementation

✅ **No Server Required** - Pure HTML/JS/CSS
✅ **Fast Loading** - Tiles load progressively
✅ **Mobile Friendly** - Touch controls work
✅ **SEO Friendly** - Proper meta tags
✅ **Easy to Update** - Just add folders
✅ **Professional** - Clean, modern design
✅ **Scalable** - Add unlimited tours

---

**Created by**: Passa Group
**Last Updated**: November 2025
**Version**: 1.0
