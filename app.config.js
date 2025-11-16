import 'dotenv/config';

export default {
  expo: {
    name: "Flikt CRM",
    slug: "flikt-crm",
    version: "1.0.0",
    orientation: "portrait",
    icon: "./assets/icon.png",
    userInterfaceStyle: "light",
    splash: {
      image: "./assets/splash.png",
      resizeMode: "contain",
      backgroundColor: "#ffffff"
    },
    android: {
      package: "com.anujkpandit.fliktcrm",  // 👈 add this line
      versionCode: 1,
    },
    extra: {
      API_URL: process.env.API_URL,
      eas: {
        projectId: "a2ebe238-d82e-4f9b-9b64-d855433e8cbc",
      },
    },
  },
};
