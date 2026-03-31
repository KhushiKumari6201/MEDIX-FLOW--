import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';

const resources = {
  en: {
    translation: {
      "ADMIN": "Admin",
      "DOCTOR": "Doctor",
      "LOGOUT": "Logout",
      "DASHBOARD": "Dashboard",
      "APPOINTMENTS": "Appointments",
      "ADD_DOCTOR": "Add Doctor",
      "DOCTORS_LIST": "Doctors List",
      "PROFILE": "Profile",
      "DOCTORS": "Doctors",
      "PATIENTS": "Patients",
      "LATEST_BOOKINGS": "Latest Bookings",
      "BOOKING_ON": "Booking on",
      "CANCELLED": "Cancelled",
      "COMPLETED": "Completed",
      "ALL_DOCTORS": "All Doctors",
      "AVAILABLE": "Available",
      "ALL_APPOINTMENTS": "All Appointments",
      "PATIENT": "Patient",
      "AGE": "Age",
      "DATE_TIME": "Date & Time",
      "FEES": "Fees",
      "ACTION": "Action",
      "UPLOAD_DOC_IMAGE": "Upload doctor picture",
      "DOCTOR_NAME": "Doctor Name",
      "DOCTOR_EMAIL": "Doctor Email",
      "DOCTOR_PASSWORD": "Set Password",
      "EXPERIENCE": "Experience",
      "SPECIALITY": "Speciality",
      "DEGREE": "Degree",
      "ADDRESS": "Address",
      "ABOUT_DOCTOR": "About Doctor",
      "SUBMIT_DOCTOR": "Add doctor"
    }
  },
  hi: {
    translation: {
      "ADMIN": "एडमिन",
      "DOCTOR": "डॉक्टर",
      "LOGOUT": "लॉगआउट",
      "DASHBOARD": "डैशबोर्ड",
      "APPOINTMENTS": "नियुक्तियाँ",
      "ADD_DOCTOR": "डॉक्टर जोड़ें",
      "DOCTORS_LIST": "डॉक्टरों की सूची",
      "PROFILE": "प्रोफ़ाइल",
      "DOCTORS": "डॉक्टर",
      "PATIENTS": "मरीज",
      "LATEST_BOOKINGS": "नवीनतम बुकिंग",
      "BOOKING_ON": "पर बुकिंग",
      "CANCELLED": "रद्द किया गया",
      "COMPLETED": "पूरा हुआ",
      "ALL_DOCTORS": "सभी डॉक्टर",
      "AVAILABLE": "उपलब्ध",
      "ALL_APPOINTMENTS": "सभी नियुक्तियाँ",
      "PATIENT": "मरीज",
      "AGE": "उम्र",
      "DATE_TIME": "दिनांक और समय",
      "FEES": "शुल्क",
      "ACTION": "कार्रवाई",
      "UPLOAD_DOC_IMAGE": "डॉक्टर की फोटो अपलोड करें",
      "DOCTOR_NAME": "डॉक्टर का नाम",
      "DOCTOR_EMAIL": "डॉक्टर का ईमेल",
      "DOCTOR_PASSWORD": "पासवर्ड सेट करें",
      "EXPERIENCE": "अनुभव",
      "SPECIALITY": "विशेषता",
      "DEGREE": "डिग्री",
      "ADDRESS": "पता",
      "ABOUT_DOCTOR": "डॉक्टर के बारे में",
      "SUBMIT_DOCTOR": "डॉक्टर जोड़ें"
    }
  },
  te: {
    translation: {
      "ADMIN": "అడ్మిన్",
      "DOCTOR": "వైద్యుడు",
      "LOGOUT": "లాగ్అవుట్",
      "DASHBOARD": "డ్యాష్‌బోర్డ్",
      "APPOINTMENTS": "నియామకాలు",
      "ADD_DOCTOR": "వైద్యుడిని జోడించు",
      "DOCTORS_LIST": "వైద్యుల జాబితా",
      "PROFILE": "ప్రొఫైల్",
      "DOCTORS": "వైద్యులు",
      "PATIENTS": "రోగులు",
      "LATEST_BOOKINGS": "తాజా బుకింగ్‌లు",
      "BOOKING_ON": "బుకింగ్",
      "CANCELLED": "రద్దు చేయబడింది",
      "COMPLETED": "పూర్తయింది",
      "ALL_DOCTORS": "అన్ని వైద్యులు",
      "AVAILABLE": "అందుబాటులో ఉంది",
      "ALL_APPOINTMENTS": "అన్ని నియామకాలు",
      "PATIENT": "రోగి",
      "AGE": "వయస్సు",
      "DATE_TIME": "తేదీ మరియు సమయం",
      "FEES": "ఫీజు",
      "ACTION": "చర్య",
      "UPLOAD_DOC_IMAGE": "వైద్యుడి చిత్రాన్ని అప్‌లోడ్ చేయండి",
      "DOCTOR_NAME": "వైద్యుడి పేరు",
      "DOCTOR_EMAIL": "వైద్యుడి ఇమెయిల్",
      "DOCTOR_PASSWORD": "పాస్‌వర్డ్ సెట్ చేయండి",
      "EXPERIENCE": "అనుభవం",
      "SPECIALITY": "ప్రత్యేకత",
      "DEGREE": "డిగ్రీ",
      "ADDRESS": "చిరునామా",
      "ABOUT_DOCTOR": "వైద్యుడి గురించి",
      "SUBMIT_DOCTOR": "వైద్యుడిని జోడించు"
    }
  },
  or: {
    translation: {
      "ADMIN": "ଆଡମିନ୍",
      "DOCTOR": "ଡାକ୍ତର",
      "LOGOUT": "ଲଗ୍ ଆଉଟ୍",
      "DASHBOARD": "ଡ୍ୟାସବୋର୍ଡ",
      "APPOINTMENTS": "ନିଯୁକ୍ତି",
      "ADD_DOCTOR": "ଡାକ୍ତର ଯୋଡ଼ନ୍ତୁ",
      "DOCTORS_LIST": "ଡାକ୍ତର ତାଲିକା",
      "PROFILE": "ମୋ ପ୍ରୋଫାଇଲ୍",
      "DOCTORS": "ଡାକ୍ତର",
      "PATIENTS": "ରୋଗୀ",
      "LATEST_BOOKINGS": "ନୂତନ ବୁକିଂ",
      "BOOKING_ON": "ବୁକିଂ",
      "CANCELLED": "ବାତିଲ ହେଲା",
      "COMPLETED": "ସମାପ୍ତ",
      "ALL_DOCTORS": "ସମସ୍ତ ଡାକ୍ତର",
      "AVAILABLE": "ଉପଲବ୍ଧ",
      "ALL_APPOINTMENTS": "ସମସ୍ତ ନିଯୁକ୍ତି",
      "PATIENT": "ରୋଗୀ",
      "AGE": "ବୟସ",
      "DATE_TIME": "ତାରିଖ ଏବଂ ସମୟ",
      "FEES": "ଫି",
      "ACTION": "କାର୍ଯ୍ୟାନୁଷ୍ଠାନ",
      "UPLOAD_DOC_IMAGE": "ଡାକ୍ତରଙ୍କ ଛବି ଅପଲୋଡ୍ କରନ୍ତୁ",
      "DOCTOR_NAME": "ଡାକ୍ତରଙ୍କ ନାମ",
      "DOCTOR_EMAIL": "ଡାକ୍ତରଙ୍କ ଇମେଲ୍",
      "DOCTOR_PASSWORD": "ପାସୱାର୍ଡ ସେଟ୍ କରନ୍ତୁ",
      "EXPERIENCE": "ଅଭିଜ୍ଞତା",
      "SPECIALITY": "ବିଶେଷତା",
      "DEGREE": "ଡିଗ୍ରୀ",
      "ADDRESS": "ଠିକଣା",
      "ABOUT_DOCTOR": "ଡାକ୍ତରଙ୍କ ବିଷୟରେ",
      "SUBMIT_DOCTOR": "ଡାକ୍ତର ଯୋଡ଼ନ୍ତୁ"
    }
  }
};

i18n
  .use(initReactI18next)
  .init({
    resources,
    lng: 'en',
    fallbackLng: 'en',
    interpolation: {
      escapeValue: false
    }
  });

export default i18n;
