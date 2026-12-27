const div = document.querySelectorAll(".faq-question");
const languages = document.querySelectorAll(".language-selector");
const heroTitle = document.querySelector("#hero-title");
const heroSubtitle = document.querySelector("#hero-subtitle");
const heroDescription = document.querySelector("#hero-description");
const heroEmail = document.querySelector("#hero-email");
const heroButton = document.querySelector("#hero-button");
const signIn = document.querySelector("#sign-in");
const trendingTitle = document.querySelector("#trending-title");
const reasonsTitle = document.querySelector("#reasons-title");
const heading1 = document.querySelector("#heading1");
const heading2 = document.querySelector("#heading2");
const heading3 = document.querySelector("#heading3");
const heading4 = document.querySelector("#heading4");
const para1 = document.querySelector("#para1");
const para2 = document.querySelector("#para2");
const para3 = document.querySelector("#para3");
const para4 = document.querySelector("#para4");
const faqTitle = document.querySelector("#faq-title");
const faqHeading1 = document.querySelector("#faq-heading1");
const faqHeading2 = document.querySelector("#faq-heading2");
const faqHeading3 = document.querySelector("#faq-heading3");
const faqHeading4 = document.querySelector("#faq-heading4");
const faqHeading5 = document.querySelector("#faq-heading5");
const faqHeading6 = document.querySelector("#faq-heading6");
const faqPara1 = document.querySelector("#faq-para1");
const faqPara2 = document.querySelector("#faq-para2");
const faqPara3 = document.querySelector("#faq-para3");
const faqPara4 = document.querySelector("#faq-para4");
const faqPara5 = document.querySelector("#faq-para5");
const faqPara6 = document.querySelector("#faq-para6");
const faqPara7 = document.querySelector("#faq-para7");
const faqPara8 = document.querySelector("#faq-para8");
const faqPara9 = document.querySelector("#faq-para9");
const loginTitle = document.querySelector("#login-title");
const loginEmail = document.querySelector("#login-email");
const loginButton = document.querySelector("#login-button");
const footerTitle = document.querySelector("#footer-title");
const footerHeading1 = document.querySelector("#footer-heading1");
const footerHeading2 = document.querySelector("#footer-heading2");
const footerHeading3 = document.querySelector("#footer-heading3");
const footerHeading4 = document.querySelector("#footer-heading4");
const footerHeading5 = document.querySelector("#footer-heading5");
const footerHeading6 = document.querySelector("#footer-heading6");
const footerHeading7 = document.querySelector("#footer-heading7");
const footerHeading8 = document.querySelector("#footer-heading8");
const footerHeading9 = document.querySelector("#footer-heading9");
const footerHeading10 = document.querySelector("#footer-heading10");
const footerHeading11 = document.querySelector("#footer-heading11");
const footerHeading12 = document.querySelector("#footer-heading12");
const footerHeading13 = document.querySelector("#footer-heading13");
const footerHeading14 = document.querySelector("#footer-heading14");
const footerHeading15 = document.querySelector("#footer-heading15");
const lastTitle = document.querySelector("#last-title");
const lastContent = document.querySelector("#last-content");

const translations = {
   english:{
      title: "Unlimited movies, shows, and more",
      subTitle: "Starts at ₹149. Cancel at any time.",
      description:  "Ready to watch? Enter your email to create or restart your membership.",
      email: "Email Address",
      button: "Get Started >",
      signIn: "Sign in",
      trendingTitle: "Trending Now",
      reasonsTitle: "More reasons to join",
      heading1: "Enjoy on your TV",
      para1: "Watch on smart TVs, PlayStation, Xbox, Chromecast, Apple TV, Blu-ray players and more.",
      heading2: "Download your shows to watch offline",
      para2: "Save your favourites easily and always have something to watch.",
      heading3: "Watch everywhere",
      para3: "Stream unlimited movies and TV shows on your phone, tablet, laptop, and TV.",
      heading4: "Create profiles for kids",
      para4: "Send kids on adventures with their favourite characters in a space made just for them — free with your membership.",
      faqTitle: "Frequently Asked Questions",
      faqHeading1: "What is Netflix?",
      faqPara1: "Netflix is a streaming service that offers a wide variety of award-winning TV shows, movies, anime, documentaries and more – on thousands of internet-connected devices.",
      faqPara2: "You can watch as much as you want, whenever you want, without a single ad – all for one low monthly price. There's always something new to discover, and new TV shows and movies are added every week!",
      faqHeading2: "How much does Netflix cost?",
      faqPara3: "Watch Netflix on your smartphone, tablet, Smart TV, laptop, or streaming device, all for one fixed monthly fee. Plans range from ₹149 to ₹649/month.",
      faqHeading3: "Where can I Watch?",
      faqPara4: "Watch anywhere, anytime. Sign in with your Netflix account to watch instantly on the web at netflix.com from your personal computer or on any internet-connected device that offers the Netflix app, including smart TVs, smartphones, tablets, streaming media players and game consoles.",
      faqPara5: "You can also download your favourite shows with the iOS or Android app. Use downloads to watch while you're on the go and without an internet connection. Take Netflix with you anywhere.",
      faqHeading4: "How do I cancel?",
      faqPara6: "Netflix is flexible. You can easily cancel your account online in two clicks. There are no cancellation fees – start or stop your account anytime.",
      faqHeading5: "What can I Watch on Netflix?",
      faqPara7: "Netflix has an extensive library of feature films, documentaries, shows, anime, award-winning Netflix originals, and more. Watch as much as you want, anytime you want.",
      faqHeading6: "Is Netflix good for Kids?",
      faqPara8: "The Netflix Kids experience is included in your membership to give parents control while kids enjoy family-friendly TV shows and films in their own space.",
      faqPara9: "Kids profiles come with PIN-protected parental controls that let you restrict the maturity rating of content kids can watch and block specific titles you don’t want kids to see.",
      loginTitle: "Ready to watch? Enter your email to create or restart your membership.",
      loginEmail: "Email Address",
      loginButton: "Get Started >",
      footerTitle: "Questions? Call <a href='#'>000-800-919-1743</a>",
      footerHeading1: "<a href='#'>FAQ</a>",
      footerHeading2: "<a href='#'>Investor Relations</a>",
      footerHeading3: "<a href='#'>Privacy</a>",
      footerHeading4: "<a href='#'>Speed Test</a>",
      footerHeading5: "<a href='#'>Help Center</a>",
      footerHeading6: "<a href='#'>Jobs</a>",
      footerHeading7: "<a href='#'>Cookie Preferences</a>",
      footerHeading8: "<a href='#'>Legal Notices</a>",
      footerHeading9: "<a href='#'>Account</a>",
      footerHeading10: "<a href='#'>Ways to Watch</a>",
      footerHeading11: "<a href='#'>Corporate Information</a>",
      footerHeading12: "<a href='#'>Only on Netflix</a>",
      footerHeading13: "<a href='#'>Media Centre</a>",
      footerHeading14: "<a href='#'>Terms of Use</a>",
      footerHeading15: "<a href='#'>Contact Us</a>",
      lastTitle: "Netflix India",
      lastContent: "This page is protected by Google reCAPTCHA to ensure you're not a bot.",
   },
    
    hindi:{
      title:  "अनलिमिटेड फ़िल्में, टीवी शो, और बहुत कुछ",
      subTitle: "₹149 से शुरू होता है. कभी भी कैंसल करें.",
      description: "देखने के लिए तैयार हैं? अपनी मेंबरशिप बनाने या रीस्टार्ट करने के लिए अपना ईमेल एड्रेस डालें.",
      email: "ईमेल एड्रेस",
      button: "शुरू करें >",
      signIn: "साइन इन करें",
      trendingTitle: "ट्रेंडिंग नाउ",
      reasonsTitle: "शामिल होने की ज़्यादा वजहें",
      heading1: "अपने टीवी पर आनंद लें",
      para1: "स्मार्ट टीवी, PlayStation, Xbox, Chromecast, Apple TV, Blu-ray प्लेयर के साथ ही दूसरे डिवाइस पर भी देखें.",
      heading2: "ऑफ़लाइन देखने के लिए अपने शो डाउनलोड करें",
      para2: "अपने पसंदीदा शो और फ़िल्में सेव करें, ताकि आप कभी भी इन्हें देख सकें.",
      heading3: "हर जगह देखें",
      para3: "बिना ज़्यादा पेमेंट किए, अपने फ़ोन, टैबलेट, लैपटॉप और टीवी पर अनलिमिटेड फ़िल्में और टीवी शो स्ट्रीम करें.",
      heading4: "बच्चों के लिए प्रोफ़ाइल बनाएं",
      para4: "बच्चों को अपने पसंदीदा किरदारों के साथ उस रोमांचक सफ़र पर जाने दें जो सिर्फ़ उनके लिए ही है - आपकी मेंबरशिप के साथ फ़्री.",
      faqTitle: "अक्सर पूछे जाने वाले सवाल",
      faqHeading1: "Netflix क्या है?",
      faqPara1: "Netflix एक स्ट्रीमिंग सर्विस है जिसके ज़रिए आप हज़ारों इंटरनेट-कनेक्टेड डिवाइस पर तरह-तरह के अवॉर्ड विजेता टीवी शो, फ़िल्में, ऐनिमे, डॉक्यूमेंट्रीज़ का लुत्फ़ उठा सकते हैं.",
      faqPara2: "आप जब चाहें, जितना चाहें, बिना किसी विज्ञापन के देख सकते हैं – सारा कॉन्टेंट बहुत कम मासिक शुल्क पर. खोजने के लिए हमेशा कुछ नया होता है और हर हफ़्ते नए टीवी शो और फ़िल्में जोड़ी जाती हैं!",
      faqHeading2: "Netflix की कीमत कितनी है?",
      faqPara3: "हर महीने एक तय फ़ी देकर अपने स्मार्टफ़ोन, टैबलेट, स्मार्ट टीवी, लैपटॉप या स्ट्रीमिंग डिवाइस पर Netflix देखें. प्लान की कीमतें ₹149 से ₹649/माह (प्री-टैक्स) के बीच हैं.",
      faqHeading3: "मैं कहाँ देख सकता/सकती हूँ?",
      faqPara4: "कहीं भी, कभी भी देखें. तुरंत देखने के लिए वेब पर netflix.com पर जाकर अपने Netflix अकाउंट से साइन इन करें. आप Netflix ऐप ऑफ़र करने वाले इंटरनेट से जुड़े किसी भी डिवाइस से साइन इन कर सकते हैं जैसे कि आपका पर्सनल कंप्यूटर या स्मार्ट टीवी, स्मार्ट फ़ोन, टैबलेट, स्ट्रीमिंग मीडिया प्लेयर और गेम कंसोल.",
      faqPara5: "आप iOS या Android ऐप से भी अपने पसंदीदा शो डाउनलोड कर सकते हैं. चलते-फिरते और बिना इंटरनेट कनेक्शन के देखने के लिए डाउनलोड का उपयोग करें. Netflix को अपने साथ कहीं भी ले जाएं.",
      faqHeading4: "मैं कैसे कैंसल करूँ?",
      faqPara6: "Netflix आपकी ज़रूरतों के हिसाब से काम करता है. आप आसानी से दो क्लिक में अपने अकाउंट को ऑनलाइन कैंसल कर सकते हैं. कोई कैंसलेशन फ़ीस नहीं है – अपना अकाउंट कभी भी शुरू या बंद करें.",
      faqHeading5: "मैं Netflix पर क्या देख सकता/सकती हूँ?",
      faqPara7: "Netflix की बहुत बड़ी लाइब्रेरी में फ़ीचर फ़िल्मों, डॉक्यूमेंट्री, टीवी शो, ऐनिमे, अवॉर्ड-विनिंग Netflix ओरिजिनल्स के अलावा और भी बहुत कुछ है. आप जितना चाहें, कभी भी देखें.",
      faqHeading6: "क्या Netflix बच्चों के लिए ठीक है?",
      faqPara8: "आपकी मेंबरशिप में Netflix किड्स एक्सपीरियंस शामिल है. बच्चे अपनी तरह से पारिवारिक टीवी शो और फ़िल्मों का आनंद लेते हैं, लेकिन आप उनके द्वारा देखे जाने वाले कॉन्टेंट को कंट्रोल कर सकते हैं.",
      faqPara9: "बच्चों की प्रोफ़ाइल में PIN से सुरक्षित पैरेंटल कंट्रोल्स होते हैं जिससे आप बच्चों को मेच्योरिटी रेटिंग वाले कॉन्टेंट देखने से रोक सकते हैं और उन टाइटल को ब्लॉक कर सकते हैं जिन्हें आप नहीं चाहते हैं कि बच्चे देखें.",
      loginTitle: "देखने के लिए तैयार हैं? अपनी मेंबरशिप बनाने या रीस्टार्ट करने के लिए अपना ईमेल एड्रेस डालें.",
      loginEmail: "ईमेल एड्रेस",
      loginButton: "शुरू करें >",
      footerTitle: "कोई सवाल? <a href='#'>000-800-919-1743</a> पर कॉल करें",
      footerHeading1: "<a href='#'>FAQ</a>",
      footerHeading2: "<a href='#'>इंवेस्टर संबंध</a>",
      footerHeading3: "<a href='#'>प्रायवेसी</a>",
      footerHeading4: "<a href='#'>स्पीड टेस्ट</a>",
      footerHeading5: "<a href='#'>सहायता केंद्र</a>",
      footerHeading6: "<a href='#'>नौकरियां</a>",
      footerHeading7: "<a href='#'>कुकी प्रेफ़रेंस</a>",
      footerHeading8: "<a href='#'>कानूनी सूचनाएं</a>",
      footerHeading9: "<a href='#'>अकाउंट</a>",
      footerHeading10: "<a href='#'>देखने के तरीके</a>",
      footerHeading11: "<a href='#'>कॉरपोरेट जानकारी</a>",
      footerHeading12: "<a href='#'>सिर्फ़ Netflix पर</a>",
      footerHeading13: "<a href='#'>मीडिया केंद्र</a>",
      footerHeading14: "<a href='#'>उपयोग की शर्तें</a>",
      footerHeading15: "<a href='#'>हमसे संपर्क करें</a>",
      lastTitle: "Netflix भारत",
      lastContent: "यह पक्का करने के लिए कि आप बॉट नहीं हैं, यह पेज Google reCAPTCHA द्वारा सुरक्षित है.",
    }
    
};

div.forEach(element => {
   element.addEventListener("click",()=>{
      const answer = element.nextElementSibling;
      const icon = element.querySelector("span");
      if(answer.style.display === "flex"){
         answer.style.display = "none";
         icon.textContent = "+";
      }else{
         answer.style.display = "flex";
         icon.textContent = "×";
      }
   })
});
languages.forEach((language)=>{
   language.addEventListener("change",()=>{
      languages.forEach((dropdown) => {
    dropdown.value = language.value;
});
  if(language.value === "hindi"){
      heroTitle.textContent = translations.hindi.title;
      heroSubtitle.textContent = translations.hindi.subTitle;
      heroDescription.textContent = translations.hindi.description;
      heroEmail.placeholder = translations.hindi.email;
      heroButton.textContent = translations.hindi.button;
      signIn.textContent = translations.hindi.signIn;
      trendingTitle.textContent = translations.hindi.trendingTitle;
      reasonsTitle.textContent = translations.hindi.reasonsTitle;
      heading1.textContent = translations.hindi.heading1;
      para1.textContent = translations.hindi.para1;
      heading2.textContent = translations.hindi.heading2;
      para2.textContent = translations.hindi.para2;
      heading3.textContent = translations.hindi.heading3;
      para3.textContent = translations.hindi.para3;
      heading4.textContent = translations.hindi.heading4;
      para4.textContent = translations.hindi.para4;
      faqTitle.textContent = translations.hindi.faqTitle;
      faqHeading1.textContent = translations.hindi.faqHeading1;
      faqPara1.textContent = translations.hindi.faqPara1;
      faqPara2.textContent = translations.hindi.faqPara2;
      faqHeading2.textContent = translations.hindi.faqHeading2;
      faqPara3.textContent = translations.hindi.faqPara3;
      faqHeading3.textContent = translations.hindi.faqHeading3;
      faqPara4.textContent = translations.hindi.faqPara4;
      faqPara5.textContent = translations.hindi.faqPara5;
      faqHeading4.textContent = translations.hindi.faqHeading4;
      faqPara6.textContent = translations.hindi.faqPara6;
      faqHeading5.textContent = translations.hindi.faqHeading5;
      faqPara7.textContent = translations.hindi.faqPara7;
      faqHeading6.textContent = translations.hindi.faqHeading6;
      faqPara8.textContent = translations.hindi.faqPara8;
      faqPara9.textContent = translations.hindi.faqPara9;
      loginTitle.textContent = translations.hindi.loginTitle;
      loginEmail.placeholder = translations.hindi.loginEmail;
      loginButton.textContent = translations.hindi.loginButton;
      footerTitle.innerHTML = translations.hindi.footerTitle;
      footerHeading1.innerHTML = translations.hindi.footerHeading1;
      footerHeading2.innerHTML = translations.hindi.footerHeading2;
      footerHeading3.innerHTML = translations.hindi.footerHeading3;
      footerHeading4.innerHTML = translations.hindi.footerHeading4;
      footerHeading5.innerHTML = translations.hindi.footerHeading5;
      footerHeading6.innerHTML = translations.hindi.footerHeading6;
      footerHeading7.innerHTML = translations.hindi.footerHeading7;
      footerHeading8.innerHTML = translations.hindi.footerHeading8;
      footerHeading9.innerHTML = translations.hindi.footerHeading9;
      footerHeading10.innerHTML = translations.hindi.footerHeading10;
      footerHeading11.innerHTML = translations.hindi.footerHeading11;
      footerHeading12.innerHTML = translations.hindi.footerHeading12;
      footerHeading13.innerHTML = translations.hindi.footerHeading13;
      footerHeading14.innerHTML = translations.hindi.footerHeading14;
      footerHeading15.innerHTML = translations.hindi.footerHeading15;
      lastTitle.textContent = translations.hindi.lastTitle;
      lastContent.textContent = translations.hindi.lastContent;

  }else{
      heroTitle.textContent = translations.english.title;
      heroSubtitle.textContent = translations.english.subTitle;
      heroDescription.textContent = translations.english.description;
      heroEmail.placeholder = translations.english.email;
      heroButton.textContent = translations.english.button;
      signIn.textContent = translations.english.signIn;
      trendingTitle.textContent = translations.english.trendingTitle;
      reasonsTitle.textContent = translations.english.reasonsTitle;
      heading1.textContent = translations.english.heading1;
      para1.textContent = translations.english.para1;
      heading2.textContent = translations.english.heading2;
      para2.textContent = translations.english.para2;
      heading3.textContent = translations.english.heading3;
      para3.textContent = translations.english.para3;
      heading4.textContent = translations.english.heading4;
      para4.textContent = translations.english.para4;
      faqTitle.textContent = translations.english.faqTitle;
      faqHeading1.textContent = translations.english.faqHeading1;
      faqPara1.textContent = translations.english.faqPara1;
      faqPara2.textContent = translations.english.faqPara2;
      faqHeading2.textContent = translations.english.faqHeading2;
      faqPara3.textContent = translations.english.faqPara3;
      faqHeading3.textContent = translations.english.faqHeading3;
      faqPara4.textContent = translations.english.faqPara4;
      faqPara5.textContent = translations.english.faqPara5;
      faqHeading4.textContent = translations.english.faqHeading4;
      faqPara6.textContent = translations.english.faqPara6;
      faqHeading5.textContent = translations.english.faqHeading5;
      faqPara7.textContent = translations.english.faqPara7;
      faqHeading6.textContent = translations.english.faqHeading6;
      faqPara8.textContent = translations.english.faqPara8;
      faqPara9.textContent = translations.english.faqPara9;
      loginTitle.textContent = translations.english.loginTitle;
      loginEmail.placeholder = translations.english.loginEmail;
      loginButton.textContent = translations.english.loginButton;
      footerTitle.innerHTML = translations.english.footerTitle;
      footerHeading1.innerHTML = translations.english.footerHeading1;
      footerHeading2.innerHTML = translations.english.footerHeading2;
      footerHeading3.innerHTML = translations.english.footerHeading3;
      footerHeading4.innerHTML = translations.english.footerHeading4;
      footerHeading5.innerHTML = translations.english.footerHeading5;
      footerHeading6.innerHTML = translations.english.footerHeading6;
      footerHeading7.innerHTML = translations.english.footerHeading7;
      footerHeading8.innerHTML = translations.english.footerHeading8;
      footerHeading9.innerHTML = translations.english.footerHeading9;
      footerHeading10.innerHTML = translations.english.footerHeading10;
      footerHeading11.innerHTML = translations.english.footerHeading11;
      footerHeading12.innerHTML = translations.english.footerHeading12;
      footerHeading13.innerHTML = translations.english.footerHeading13;
      footerHeading14.innerHTML = translations.english.footerHeading14;
      footerHeading15.innerHTML = translations.english.footerHeading15;
      lastTitle.textContent = translations.english.lastTitle;
      lastContent.textContent = translations.english.lastContent;

  }
})
});
