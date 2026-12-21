# Htut Dhamma (ထွဋ်ဓမ္မ) - Public Web Client Design Specification

## 1. Aesthetic & Theme Overview
- **Style:** Modern Glassmorphism combined with a clean, serene white theme appropriate for a Buddhist spiritual platform[cite: 3].
- **Background:** Soft, light-gray neutral base with a subtle, watermarked spiritual background (e.g., ancient Myanmar pagoda or Bodhi tree landscape with low opacity)[cite: 3].
- **Glass Effect:** Translucent white containers using Tailwind CSS (`bg-white/70 backdrop-blur-md border border-white/40 shadow-lg`)[cite: 3].

## 2. Navigation Bar (Header)
- **Position:** Fixed/Floating top navbar with glassmorphism (`bg-white/80 backdrop-blur-md border-b border-gray-200/50`)[cite: 3].
- **Logo:** Stylized Bodhi leaf icon in deep terracotta/brown alongside "ထွဋ်ဓမ္မ" (Htut Dhamma) text[cite: 3].
- **Menu Items:** 
  - ပင်မ (Home)
  - တရားတော်များ (Audios)
  - ဆရာတော်များ (Teachers)
  - ဓမ္မစာအုပ်များ (Books)
  - အကြောင်းအရာ (About)
- **Right Actions:** Search icon, user profile dropdown ("User v"), and a clean pill-shaped layout[cite: 3].

## 3. Hero Section (Daily Devotional / နေ့စဉ် တရားတော်)
- **Title:** "နေ့စဉ် တရားတော်" (Daily Dhamma Talk) in bold, elegant typography[cite: 3].
- **Featured Audio Card:** Frosted glass banner containing a prominent emerald-green circular Play button, the title of the talk (e.g., "သတိပဋ္ဌာန်တရားတော် - အပိုင်း ၁"), and the Sayadaw's name[cite: 3].
- **Action Button:** A clean, pill-shaped "Donate (လှူဒါန်းရန်)" button on the right side[cite: 3].

## 4. Main Content Section (Recently Uploaded / Teachers Grid)
- **Section Heading:** "မကြာသေးမီက တင်ထားသော တရားတော်များ / ဆရာတော်များ"[cite: 3]
- **Grid Layout:** 3-column responsive grid featuring frosted glass cards (`bg-white/60 backdrop-blur-md`)[cite: 3].
- **Card Elements:**
  - Circular avatar/placeholder for the Sayadaw[cite: 3].
  - Sayadaw name and title (e.g., "ရွှေဉာဏ်ဓဓု ဆရာတော်", "ပါမောက္ခချုပ်ဆရာတော်")[cite: 3].
  - Quick link buttons: "တရားတော်များ (Audios)" and "အတ္ထုပ္ပတ္တိ (Bio)"[cite: 3].

## 5. Footer
- Simple, clean minimal footer featuring: ဆက်သွယ်ရန် (Contact), မူပိုင်ခွင့် (Copyright), and FAQ[cite: 3].

## 6. Tech Stack & Styling Guidelines (Tailwind CSS)
- **Blur Utilities:** `backdrop-blur-md`, `backdrop-blur-lg`[cite: 3]
- **Borders & Shadows:** `border border-white/50 shadow-xl`[cite: 3]
- **Icons:** Use `lucide-react` for clean, minimal stroke icons[cite: 3].