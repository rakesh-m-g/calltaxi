import { createContext, useContext, useEffect, useMemo, useState } from "react";

const STORAGE_KEY = "contact_taxi_language";

const translations = {
  en: {
    whereAreYou: "Where are you now?",
    locationSubtitle: "We use your location to find nearby vehicles.",
    // homeTagline: "Call drivers directly. No booking fees.",
    useCurrentLocation: "Use my current location",
    placeName: "Place name",
    fullName: "Full name",
    vehicleType: "Vehicle type",
    searchRadius: "Search radius",
    searchDrivers: "Search drivers",
    editProfile: "Edit profile",
    logout: "Logout",
    cancel: "Cancel",
    logOutConfirm: "Are you sure you want to log out?",
    driverProfile: "Driver profile",
    driverIdCard: "Your driver ID card.",
    navHome: "Home",
    navDriver: "Driver",
    serviceRadius: "Service radius",
    serviceArea: "Service area",
    phone: "Phone",
    vehicleNumber: "Vehicle number",
    vehicle: "Vehicle",
    online: "Online",
    offline: "Offline",
    language: "Language",
    editProfileTitle: "Edit profile",
    editProfileSubtitle: "Update your driver details.",
    saveChanges: "Save changes",
    saveProfile: "Save profile",
    chooseLanguage: "Choose your preferred language",
    loggedOut: "You have been logged out",
    signedIn: "Signed in with Google successfully",
    nowOnline: "You are now online",
    nowOffline: "You are now offline",
    locating: "Locating...",
    loadingProfile: "Loading profile...",
    loadingDrivers: "Loading drivers...",
    noDrivers: "No drivers found for this location.",
    driverLoginTitle: "Driver login",
    driverLoginSubtitle: "Continue with Google to access driver tools.",
    redirectingHome: "Redirecting to home...",
    redirectingLogin: "Redirecting to login...",
    redirectingDriver: "Redirecting to your driver area...",
    searching: "Searching...",
    availableDrivers: "Available drivers",
    nearbyDriversFor: "Nearby drivers for",
    nearbyDriversDescription: "Nearby drivers based on your location.",
    goLogin: "Go to login",
    saving: "Saving...",
    searchingPlaces: "Searching places...",
    locationPermissionRequired: "Location permission is required",
    locationNotSupported: "Geolocation is not supported in this browser.",
    placeResolveFailed: "Unable to resolve place name.",
    statusUpdateFailed: "Unable to update status.",
    profileUpdated: "Profile updated successfully.",
    callDriver: "Call driver",
    checkingSession: "Checking your session...",
    allowLocationAccess: "Allow location access to find nearby vehicles",
    profileLoadFailed: "Unable to load profile.",
    googleLoginFailed: "Google login failed.",
    profileUpdateFailed: "Profile update failed.",
    placeNotFound: "Unable to find that place.",
    searchDetailsMissing: "Search details are missing. Please search again.",
    fetchDriversFailed: "Unable to fetch nearby drivers.",
    cityTitle: "{appName} in {city}",
    cityDescription: "Find taxi and auto drivers in {city}. Call directly.",
    cityCallout: "Find taxi and auto drivers in {city}. Call directly.",
    availableVehicles: "Available vehicle types",
    faqTitle: "Frequently asked questions",
    faqSubtitle: "Quick answers for riders and drivers.",
    faqQ1: "How can I find taxi numbers near me?",
    faqA1: "Select your location and search to see nearby drivers.",
    faqQ2: "Can I call drivers directly?",
    faqA2: "Yes. Each driver card has a call button.",
    faqQ3: "Is this service free?",
    faqA3: "Yes. Riders pay no commission or booking fees.",
    faqQ4: "Do drivers need to register?",
    faqA4: "Yes. Drivers sign in with Google and complete their profile.",
    shareWhatsApp: "Share on WhatsApp",
    shareMessage: "Find taxi and auto drivers near you on {appName}.",
    addToHomeScreen: "Add to Home Screen",
    yourArea: "your area",
  },
  ml: {
    whereAreYou: "നിങ്ങൾ ഇപ്പോൾ എവിടെയാണ്?",
    locationSubtitle:
      "നിങ്ങളുടെ ലൊക്കേഷൻ ഉപയോഗിച്ച് സമീപവാഹനങ്ങൾ കണ്ടെത്തുന്നു.",
    homeTagline: "ഡ്രൈവർമാരെ നേരിട്ട് വിളിക്കുക. ബുക്കിംഗ് ഫീസ് ഇല്ല.",
    useCurrentLocation: "എന്റെ ഇപ്പോഴത്തെ ലൊക്കേഷൻ ഉപയോഗിക്കുക",
    placeName: "സ്ഥലത്തിന്റെ പേര്",
    fullName: "പൂർണ്ണനാമം",
    vehicleType: "വാഹന തരം",
    searchRadius: "തിരച്ചിൽ പരിധി",
    searchDrivers: "ഡ്രൈവർമാരെ തിരയുക",
    editProfile: "പ്രൊഫൈൽ തിരുത്തുക",
    logout: "ലോഗ് ഔട്ട്",
    cancel: "റദ്ദാക്കുക",
    logOutConfirm: "ലോഗ് ഔട്ട് ചെയ്യണോ?",
    driverProfile: "ഡ്രൈവർ പ്രൊഫൈൽ",
    driverIdCard: "നിങ്ങളുടെ ഡ്രൈവർ ഐഡി കാർഡ്.",
    navHome: "ഹോം",
    navDriver: "ഡ്രൈവർ",
    serviceRadius: "സേവന പരിധി",
    serviceArea: "സേവന പ്രദേശം",
    phone: "ഫോൺ",
    vehicleNumber: "വാഹന നമ്പർ",
    vehicle: "വാഹനം",
    online: "ഓൺലൈൻ",
    offline: "ഓഫ്‌ലൈൻ",
    language: "ഭാഷ",
    editProfileTitle: "പ്രൊഫൈൽ തിരുത്തുക",
    editProfileSubtitle: "ഡ്രൈവർ വിശദാംശങ്ങൾ അപ്ഡേറ്റ് ചെയ്യുക.",
    saveChanges: "മാറ്റങ്ങൾ സൂക്ഷിക്കുക",
    saveProfile: "പ്രൊഫൈൽ സൂക്ഷിക്കുക",
    chooseLanguage: "ഇഷ്ടഭാഷ തിരഞ്ഞെടുക്കുക",
    loggedOut: "നിങ്ങൾ ലോഗ് ഔട്ട് ചെയ്തു",
    signedIn: "ഗൂഗിളിൽ വിജയകരമായി സൈൻ ഇൻ ചെയ്തു",
    nowOnline: "നിങ്ങൾ ഇപ്പോൾ ഓൺലൈനാണ്",
    nowOffline: "നിങ്ങൾ ഇപ്പോൾ ഓഫ്‌ലൈൻ ആണ്",
    locating: "ലൊക്കേഷൻ കണ്ടെത്തുന്നു...",
    loadingProfile: "പ്രൊഫൈൽ ലോഡ് ചെയ്യുന്നു...",
    loadingDrivers: "ഡ്രൈവർമാരെ ലോഡ് ചെയ്യുന്നു...",
    noDrivers: "ഈ സ്ഥലത്ത് ഡ്രൈവർമാരില്ല.",
    driverLoginTitle: "ഡ്രൈവർ ലോഗിൻ",
    driverLoginSubtitle: "ഡ്രൈവർ ടൂൾസിനായി ഗൂഗിളിൽ തുടരുക.",
    redirectingHome: "ഹോമിലേക്ക് തിരിക്കുന്നു...",
    redirectingLogin: "ലോഗിനിലേക്ക് തിരിക്കുന്നു...",
    redirectingDriver: "ഡ്രൈവർ ഏരിയിലേക്ക് മാറ്റുന്നു...",
    searching: "തിരയുന്നു...",
    availableDrivers: "ലഭ്യമായ ഡ്രൈവർമാർ",
    nearbyDriversFor: "സമീപത്തെ ഡ്രൈവർമാർ",
    nearbyDriversDescription:
      "നിങ്ങളുടെ ലൊക്കേഷനുസരിച്ച് അടുത്തുള്ള ഡ്രൈവർമാർ.",
    goLogin: "ലോഗിനിലേക്ക് പോകുക",
    saving: "സൂക്ഷിക്കുന്നു...",
    searchingPlaces: "സ്ഥലങ്ങൾ തിരയുന്നു...",
    locationPermissionRequired: "ലൊക്കേഷൻ അനുമതി ആവശ്യമാണ്",
    locationNotSupported: "ഈ ബ്രൗസറിൽ ജിയോളൊക്കേഷൻ പിന്തുണയ്ക്കില്ല.",
    placeResolveFailed: "സ്ഥലത്തിന്റെ പേര് കണ്ടെത്താനായില്ല.",
    statusUpdateFailed: "സ്റ്റാറ്റസ് അപ്ഡേറ്റ് ചെയ്യാനായില്ല.",
    profileUpdated: "പ്രൊഫൈൽ വിജയകരമായി അപ്ഡേറ്റ് ചെയ്തു.",
    callDriver: "ഡ്രൈവർ വിളിക്കുക",
    checkingSession: "സെഷൻ പരിശോധിക്കുന്നു...",
    allowLocationAccess: "സമീപവാഹനങ്ങൾ കണ്ടെത്താൻ ലൊക്കേഷൻ അനുമതി നൽകുക",
    profileLoadFailed: "പ്രൊഫൈൽ ലോഡ് ചെയ്യാനായില്ല.",
    googleLoginFailed: "ഗൂഗിള്‍ ലോഗിൻ പരാജയപ്പെട്ടു.",
    profileUpdateFailed: "പ്രൊഫൈൽ അപ്ഡേറ്റ് പരാജയപ്പെട്ടു.",
    placeNotFound: "സ്ഥലം കണ്ടെത്താനായില്ല.",
    searchDetailsMissing: "തിരച്ചിൽ വിവരങ്ങൾ ലഭ്യമല്ല. വീണ്ടും ശ്രമിക്കുക.",
    fetchDriversFailed: "സമീപ ഡ്രൈവർമാരെ ലഭ്യമാക്കാനായില്ല.",
    cityTitle: "{city}യിൽ {appName}",
    cityDescription:
      "{city}യിലെ ടാക്സി, ഓട്ടോ ഡ്രൈവർമാരെ കണ്ടെത്തുക. നേരിട്ട് വിളിക്കുക.",
    cityCallout:
      "{city}യിലെ ടാക്സി, ഓട്ടോ ഡ്രൈവർമാരെ കണ്ടെത്തുക. നേരിട്ട് വിളിക്കുക.",
    availableVehicles: "ലഭ്യമായ വാഹനം തരം",
    faqTitle: "പതിവായി ചോദിക്കുന്ന ചോദ്യങ്ങൾ",
    faqSubtitle: "യാത്രക്കാർക്കും ഡ്രൈവർമാർക്കും ഉള്ള ചുരുക്ക ഉത്തരങ്ങൾ.",
    faqQ1: "എനിക്ക് സമീപമുള്ള ടാക്സി നമ്പറുകൾ എങ്ങനെ കണ്ടെത്താം?",
    faqA1:
      "നിങ്ങളുടെ സ്ഥലം തിരഞ്ഞെടുക്കുക, തിരച്ചിൽ ചെയ്യുക, സമീപമുള്ള ഡ്രൈവർമാരെ കാണാം.",
    faqQ2: "ഞാൻ ഡ്രൈവർമാരെ നേരിട്ട് വിളിക്കാമോ?",
    faqA2: "അതെ. ഓരോ ഡ്രൈവർ കാർഡിലും വിളിക്കാൻ ബട്ടൺ ഉണ്ടാകും.",
    faqQ3: "ഈ സേവനം സൗജന്യമാണോ?",
    faqA3: "അതെ. ഉപഭോക്താക്കൾക്ക് കമ്മീഷൻ അല്ലെങ്കിൽ ബുക്കിംഗ് ഫീസ് ഇല്ല.",
    faqQ4: "ഡ്രൈവർമാർ രജിസ്റ്റർ ചെയ്യണമോ?",
    faqA4: "അതെ. ഡ്രൈവർമാർ ഗൂഗിൾ ലോഗിൻ ഉപയോഗിച്ച് പ്രൊഫൈൽ സജ്ജമാക്കണം.",
    shareWhatsApp: "വാട്ട്സ്ആപ്പിൽ ഷെയർ ചെയ്യുക",
    shareMessage:
      "{appName} ഉപയോഗിച്ച് നിങ്ങളുടെ അടുത്തുള്ള ടാക്സി, ഓട്ടോ ഡ്രൈവർമാരെ കണ്ടെത്തൂ.",
    addToHomeScreen: "ഹോം സ്ക്രീനിലേക്ക് ചേർക്കുക",
    yourArea: "നിങ്ങളുടെ പ്രദേശം",
  },
  ta: {
    whereAreYou: "நீங்கள் இப்போது எங்கே இருக்கிறீர்கள்?",
    locationSubtitle:
      "உங்கள் இடத்தைப் பயன்படுத்தி அருகிலுள்ள வாகனங்களை தேடுகிறோம்.",
    homeTagline: "டிரைவர்களை நேரடியாக அழைக்கவும். முன்பதிவு கட்டணம் இல்லை.",
    useCurrentLocation: "என் தற்போதைய இடத்தை பயன்படுத்தவும்",
    placeName: "இடத்தின் பெயர்",
    fullName: "முழுப் பெயர்",
    vehicleType: "வாகன வகை",
    searchRadius: "தேடல் சுற்றளவு",
    searchDrivers: "டிரைவர்களை தேடு",
    editProfile: "சுயவிவரம் திருத்து",
    logout: "வெளியேறு",
    cancel: "ரத்து",
    logOutConfirm: "நீங்கள் வெளியேற விரும்புகிறீர்களா?",
    driverProfile: "டிரைவர் சுயவிவரம்",
    driverIdCard: "உங்கள் டிரைவர் ஐடி கார்ட்.",
    navHome: "முகப்பு",
    navDriver: "டிரைவர்",
    serviceRadius: "சேவை சுற்றளவு",
    serviceArea: "சேவை பகுதி",
    phone: "தொலைபேசி",
    vehicleNumber: "வாகன எண்",
    vehicle: "வாகனம்",
    online: "ஆன்லைன்",
    offline: "ஆஃப்லைன்",
    language: "மொழி",
    editProfileTitle: "சுயவிவரம் திருத்து",
    editProfileSubtitle: "டிரைவர் விவரங்களை புதுப்பிக்கவும்.",
    saveChanges: "மாற்றங்களை சேமிக்கவும்",
    saveProfile: "சுயவிவரம் சேமிக்கவும்",
    chooseLanguage: "உங்கள் விருப்ப மொழியை தேர்ந்தெடுக்கவும்",
    loggedOut: "நீங்கள் வெளியேறிவிட்டீர்கள்",
    signedIn: "கூகுள் மூலம் வெற்றிகரமாக உள்நுழைந்தீர்கள்",
    nowOnline: "நீங்கள் இப்போது ஆன்லைனில் உள்ளீர்கள்",
    nowOffline: "நீங்கள் இப்போது ஆஃப்லைனில் உள்ளீர்கள்",
    locating: "இடம் கண்டறிகிறது...",
    loadingProfile: "சுயவிவரம் ஏற்றப்படுகிறது...",
    loadingDrivers: "டிரைவர்களை ஏற்றுகிறது...",
    noDrivers: "இந்த இடத்தில் டிரைவர்கள் இல்லை.",
    driverLoginTitle: "டிரைவர் உள்நுழைவு",
    driverLoginSubtitle: "டிரைவர் கருவிகளுக்கு கூகுளில் தொடரவும்.",
    redirectingHome: "முகப்பிற்கு மாற்றப்படுகிறது...",
    redirectingLogin: "உள்நுழைவுக்கு மாற்றப்படுகிறது...",
    redirectingDriver: "டிரைவர் பகுதியில் செல்கிறது...",
    searching: "தேடுகிறது...",
    availableDrivers: "கிடைக்கும் டிரைவர்கள்",
    nearbyDriversFor: "அருகிலுள்ள டிரைவர்கள்",
    nearbyDriversDescription: "உங்கள் இடத்தை அடிப்படையாகக் கொண்ட டிரைவர்கள்.",
    goLogin: "உள்நுழைவுக்கு செல்லவும்",
    saving: "சேமிக்கிறது...",
    searchingPlaces: "இடங்களை தேடுகிறது...",
    locationPermissionRequired: "இட அனுமதி தேவை",
    locationNotSupported: "இந்த உலாவியில் ஜியோலொக்கேஷன் ஆதரவு இல்லை.",
    placeResolveFailed: "இடப்பெயரை கண்டறிய முடியவில்லை.",
    statusUpdateFailed: "நிலையை புதுப்பிக்க முடியவில்லை.",
    profileUpdated: "சுயவிவரம் வெற்றிகரமாக புதுப்பிக்கப்பட்டது.",
    callDriver: "டிரைவரை அழைக்கவும்",
    checkingSession: "சேஷனை சரிபார்க்கிறது...",
    allowLocationAccess: "அருகிலுள்ள வாகனங்களுக்கு இட அனுமதி அளிக்கவும்",
    profileLoadFailed: "சுயவிவரத்தை ஏற்ற முடியவில்லை.",
    googleLoginFailed: "கூகுள் உள்நுழைவு தோல்வியடைந்தது.",
    profileUpdateFailed: "சுயவிவரத்தை புதுப்பிக்க முடியவில்லை.",
    placeNotFound: "இடத்தை கண்டறிய முடியவில்லை.",
    searchDetailsMissing: "தேடல் விவரங்கள் இல்லை. மீண்டும் முயற்சிக்கவும்.",
    fetchDriversFailed: "அருகிலுள்ள டிரைவர்களை பெற முடியவில்லை.",
    cityTitle: "{city} இல் {appName}",
    cityDescription:
      "{city} இல் டாக்சி மற்றும் ஆட்டோ டிரைவர்களை கண்டறியுங்கள். நேரடியாக அழைக்கவும்.",
    cityCallout:
      "{city} இல் டாக்சி மற்றும் ஆட்டோ டிரைவர்களை கண்டறியுங்கள். நேரடியாக அழைக்கவும்.",
    availableVehicles: "கிடைக்கும் வாகன வகைகள்",
    faqTitle: "அடிக்கடி கேட்கப்படும் கேள்விகள்",
    faqSubtitle: "பயனர்களுக்கும் டிரைவர்களுக்கும் சில விரைவு பதில்கள்.",
    faqQ1: "என்னிடம் அருகிலுள்ள டாக்சி எண்களை எப்படி காணலாம்?",
    faqA1:
      "உங்கள் இடத்தை தேர்வு செய்து தேடுங்கள்; அருகிலுள்ள டிரைவர்களை காணலாம்.",
    faqQ2: "நான் டிரைவர்களை நேரடியாக அழைக்க முடியுமா?",
    faqA2: "ஆம். ஒவ்வொரு டிரைவர் கார்டிலும் அழைப்பு பொத்தான் இருக்கும்.",
    faqQ3: "இந்த சேவை இலவசமா?",
    faqA3: "ஆம். பயனர்களுக்கு கமிஷன் அல்லது முன்பதிவு கட்டணம் இல்லை.",
    faqQ4: "டிரைவர்கள் பதிவு செய்ய வேண்டுமா?",
    faqA4: "ஆம். டிரைவர்கள் Google login மூலம் சுயவிவரம் அமைக்க வேண்டும்.",
    shareWhatsApp: "வாட்ட்ஸ்அப்பில் பகிரவும்",
    shareMessage:
      "{appName} மூலம் அருகிலுள்ள டாக்சி மற்றும் ஆட்டோ டிரைவர்களை கண்டறியுங்கள்.",
    addToHomeScreen: "முகப்புத்திரையில் சேர்க்கவும்",
    yourArea: "உங்கள் பகுதி",
  },
};

const LanguageContext = createContext(null);

export function LanguageProvider({ children }) {
  const [language, setLanguage] = useState("en");
  const [needsSelection, setNeedsSelection] = useState(false);

  useEffect(() => {
    const stored = localStorage.getItem(STORAGE_KEY);
    if (stored && translations[stored]) {
      setLanguage(stored);
      setNeedsSelection(false);
    } else {
      setNeedsSelection(true);
    }
  }, []);

  useEffect(() => {
    document.documentElement.lang = language;
  }, [language]);

  const updateLanguage = (value) => {
    if (!translations[value]) return;
    setLanguage(value);
    localStorage.setItem(STORAGE_KEY, value);
    setNeedsSelection(false);
  };

  const value = useMemo(
    () => ({
      language,
      t: translations[language],
      setLanguage: updateLanguage,
      needsSelection,
    }),
    [language, needsSelection],
  );

  return (
    <LanguageContext.Provider value={value}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  const context = useContext(LanguageContext);
  if (!context) {
    throw new Error("useLanguage must be used within LanguageProvider");
  }
  return context;
}
