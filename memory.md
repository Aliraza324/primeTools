# PrimeToolPro: प्रोजेक्ट के नियम

इस प्रोजेक्ट में कोड लिखने से पहले यह फ़ाइल पढ़ें। हर नया कोड इन्हीं नियमों से चलेगा।

**Stack:** React, Vite, Tailwind CSS, React Router, Motion (Framer Motion), lucide-animated

## फ़ोल्डर स्ट्रक्चर

```
src/
├── animations/animation.js   सारे Motion animations
├── assets/                   images वगैरह
├── components/
│   ├── home/, about/, ...    हर पेज के components अपने फ़ोल्डर में
│   ├── common/               कई पेजों में यूज़ होने वाले components (Button, Heading, Faq, Seo)
│   ├── fba/                  FBA calculator (Home और tool पेज दोनों में)
│   └── layout/               Header, Footer, Layout
├── data/                     tools, nav, FAQ और legal text (नया tool tools.js में जोड़ें)
│   └── blog/                 हर blog post की अपनी फ़ाइल, फिर posts.js में जोड़ें
├── icons/
│   ├── icons.js              सारे icons यहीं से import होते हैं
│   └── AnimatedIcon.jsx      parent section के hover पर icon चलाता है
├── pages/<page>/<Page>.jsx   हर पेज की main फ़ाइल
├── routes/routes.js          सारे routes, lazy loading के साथ
├── utils/fba.js              calculator का formula और validation
└── App.jsx                   सिर्फ़ router लगाता है
```

## फ़ाइल की लंबाई

- `App.jsx` 10 लाइन से ज़्यादा नहीं।
- कोई भी कोड फ़ाइल 200 लाइन से ज़्यादा नहीं। बढ़ने लगे तो छोटे components में बाँटें।

## Animations

- हर animation `animations/animation.js` में लिखें, component के अंदर नहीं।
- Component में वहाँ से import करके यूज़ करें।
- Import `motion/react` से करें, `framer-motion` से नहीं।

```jsx
<motion.div {...inView} variants={fadeUp()} />
```

`onLoad` पेज खुलते ही चलाता है, `inView` स्क्रॉल करके element दिखने पर।

## Components और Pages

- हर पेज के components अपने फ़ोल्डर में: `components/<page>/`।
- हर पेज की एक main फ़ाइल: `pages/<page>/<Page>.jsx`। यह सिर्फ़ components को import करके जोड़ती है।

## Icons

- Icons सिर्फ़ `icons/icons.js` से import करें, सीधे `lucide-animated` से नहीं।
- Icon तब animate हो जब कर्सर **parent section** में आए, न कि जब icon के ऊपर आए।
- इसलिए icon हमेशा `AnimatedIcon` के ज़रिए लगाएँ:

```jsx
<AnimatedIcon icon={SearchIcon} size={24} className="text-blue-500" />
```

- Parent सबसे नज़दीकी `section`, `header` या `footer` होता है। किसी card को parent बनाना हो तो उस पर `data-icon-parent` लगाएँ।

## Routes

- सारे routes `routes/routes.js` में, और हर पेज lazy load हो:

```js
const About = lazy(() => import('../pages/about/About'))

{ path: '/about', Component: About },
```

## ध्यान रखें

- `index.css` में `* { margin: 0; padding: 0 }` न डालें। इससे Tailwind की `p-*` और `m-*` classes काम करना बंद कर देती हैं। Tailwind यह reset खुद करता है।
- `vite.config.js` का `treeShakeIcons` plugin न हटाएँ। इसके बिना सारे icons production bundle में चले जाते हैं।
