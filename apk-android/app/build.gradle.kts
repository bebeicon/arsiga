plugins {
    id("com.android.application")
}

android {
    namespace = "com.arsipkeluarga.app"
    compileSdk = 35

    defaultConfig {
        applicationId = "com.arsipkeluarga.app"
        minSdk = 24
        targetSdk = 35
        versionCode = 2
        versionName = "1.1.0"
    }

    buildTypes {
        release {
            isMinifyEnabled = false
        }
    }

    compileOptions {
        sourceCompatibility = JavaVersion.VERSION_17
        targetCompatibility = JavaVersion.VERSION_17
    }
}

dependencies {
    // Sengaja tanpa dependensi eksternal: hanya framework Android bawaan.
}
