# 🤖 Google Gemini API Integration Guide

## ✅ What's Been Integrated

Your chatbot now supports **Google Gemini AI** for intelligent, context-aware responses!

### Features:
- ✅ Real-time AI responses using Gemini Pro
- ✅ College-specific context training
- ✅ Automatic fallback to local knowledge base
- ✅ Natural language understanding
- ✅ Emoji-rich, friendly responses

---

## 🔑 How to Get Your Gemini API Key

### Step 1: Visit Google AI Studio
Go to: **https://makersuite.google.com/app/apikey**

### Step 2: Sign In
- Use your Google account
- Accept terms and conditions

### Step 3: Create API Key
1. Click **"Create API Key"**
2. Select **"Create API key in new project"** (or use existing)
3. Copy the generated API key
4. **IMPORTANT:** Save it securely!

### Step 4: Add to Your Code
Open `virtual-tour-clean.html` and find line 248:

```javascript
const GEMINI_API_KEY = 'YOUR_GEMINI_API_KEY_HERE';
```

Replace with your actual key:

```javascript
const GEMINI_API_KEY = 'AIzaSyC...your-actual-key-here';
```

---

## 🚀 How It Works

### Architecture:
```
User Question
    ↓
Check if Gemini API key exists
    ↓
YES → Call Gemini API with college context
    ↓
    Success? → Return AI response
    ↓
    Failed? → Fallback to local knowledge base
    ↓
NO → Use local knowledge base
    ↓
Display response to user
```

### College Context Provided to Gemini:
- Establishment year (1978)
- NAAC A++ grade
- 29 states, 32 countries diversity
- All courses (UG & PG)
- Facilities list
- Fee structure
- Admission process
- Awards and achievements

---

## 💡 Example Conversations

### With Gemini AI:
**User:** "What makes YM College special?"

**SrIsh (Gemini):** "YM College is truly special! 🌟 Here's what sets us apart:

1. **NAAC A++ Grade** - Top-tier accreditation
2. **Global Diversity** - Students from 29 states and 32 countries 🌍
3. **Since 1978** - Over 45 years of excellence
4. **World-class facilities** - Modern labs, library, sports
5. **Bharati Vidyapeeth** affiliation

We're not just a college, we're a global community! What specific aspect interests you? 😊"

### Without API (Fallback):
**User:** "What courses do you offer?"

**SrIsh (Local):** "YM College offers diverse programs:

📚 **Undergraduate Courses:**
• B.Sc. Computer Science
• B.Sc. Physics, Chemistry, Mathematics
• B.Com (Commerce)
• B.A. (Arts)

🎓 **Postgraduate Courses:**
• M.Sc. Computer Science
• M.Sc. Physics, Chemistry
• M.Com

All courses are affiliated with Bharati Vidyapeeth (Deemed University)."

---

## 🔧 Configuration Options

### In `virtual-tour-clean.html` (line 390-395):

```javascript
generationConfig: {
    temperature: 0.7,      // Creativity (0.0-1.0)
    topK: 40,              // Diversity
    topP: 0.95,            // Nucleus sampling
    maxOutputTokens: 1024, // Response length
}
```

### Adjust Settings:
- **Higher temperature (0.8-1.0):** More creative, varied responses
- **Lower temperature (0.3-0.5):** More focused, consistent responses
- **maxOutputTokens:** Increase for longer responses (max 2048)

---

## 🛡️ Security Best Practices

### ⚠️ IMPORTANT:

1. **Never commit API key to Git:**
   ```bash
   # Add to .gitignore
   echo "*.html" >> .gitignore
   ```

2. **Use Environment Variables (Production):**
   ```javascript
   const GEMINI_API_KEY = process.env.GEMINI_API_KEY;
   ```

3. **Implement Rate Limiting:**
   - Free tier: 60 requests/minute
   - Monitor usage at: https://makersuite.google.com/

4. **Restrict API Key:**
   - Go to Google Cloud Console
   - Set HTTP referrer restrictions
   - Limit to your domain only

---

## 📊 API Limits (Free Tier)

| Feature | Limit |
|---------|-------|
| Requests per minute | 60 |
| Requests per day | 1,500 |
| Tokens per request | 32,000 input |
| Output tokens | 2,048 max |

---

## 🐛 Troubleshooting

### Issue: "API request failed"
**Solution:**
- Check if API key is correct
- Verify key is active in Google AI Studio
- Check browser console for errors
- Ensure internet connection

### Issue: Responses are too generic
**Solution:**
- Update `collegeContext` with more specific info
- Lower temperature to 0.5
- Add more examples in context

### Issue: Slow responses
**Solution:**
- Reduce `maxOutputTokens`
- Check network speed
- Consider caching common queries

### Issue: API quota exceeded
**Solution:**
- Wait for quota reset (1 minute/1 day)
- Upgrade to paid tier
- Implement response caching

---

## 🎯 Testing Your Integration

### Test 1: Basic Question
```
User: "Hello"
Expected: Friendly greeting with college info
```

### Test 2: Specific Query
```
User: "What are the admission requirements?"
Expected: Detailed admission process
```

### Test 3: Complex Question
```
User: "Compare B.Sc and M.Sc Computer Science"
Expected: Intelligent comparison with details
```

### Test 4: Fallback
```
Remove API key temporarily
User: "Tell me about courses"
Expected: Local knowledge base response
```

---

## 📈 Monitoring Usage

### Check API Usage:
1. Visit: https://makersuite.google.com/
2. Go to **"Usage"** tab
3. Monitor requests and tokens

### Browser Console Logs:
```javascript
// Check for errors
console.log('Gemini API Error:', error);
```

---

## 🚀 Upgrade Options

### Gemini API Pricing (Paid Tier):
- **Pay-as-you-go:** $0.00025 per 1K characters
- **Higher rate limits:** 1000+ requests/minute
- **Priority support**
- **Commercial use allowed**

### To Upgrade:
1. Go to Google Cloud Console
2. Enable billing
3. Link to Gemini API project

---

## 💻 Code Structure

### Files Modified:
- `virtual-tour-clean.html` (lines 247-453)

### Key Functions:
1. **`callGeminiAPI(userMessage)`** - Makes API request
2. **`processQuery(query)`** - Routes to Gemini or fallback
3. **`sendMessage()`** - Handles user input (async)

### Dependencies:
- None! Pure JavaScript
- Works in all modern browsers
- No npm packages needed

---

## 🎉 You're All Set!

Your chatbot now has:
- ✅ AI-powered responses
- ✅ College-specific knowledge
- ✅ Automatic fallback
- ✅ Professional conversation flow
- ✅ Voice input support
- ✅ Typing indicators
- ✅ Quick action buttons

### Next Steps:
1. Get your Gemini API key
2. Replace `YOUR_GEMINI_API_KEY_HERE`
3. Test the chatbot
4. Customize responses as needed

---

## 📞 Support

### Gemini API Documentation:
- https://ai.google.dev/docs

### Google AI Studio:
- https://makersuite.google.com/

### Issues?
- Check browser console
- Verify API key
- Test with fallback mode

---

**Created by:** Passa Group  
**Last Updated:** November 2025  
**Version:** 2.0 (Gemini Integrated)
