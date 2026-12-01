/* ============================================================================
   EDIT HERE — names and all text, English + Urdu.
   - Change the names below and they change everywhere (greeting, questions,
     congratulations) — and on the envelope seal, change them in the video
     only if you re-render envelope.mp4.
   - DEFAULT_LANG: "en" opens the English version, "ur" opens the Urdu one.
     Visitors can still switch with the EN / اردو buttons at the top.
   - MUSIC_START: the mp3 is already trimmed, so it starts at the
     0:37 point of the original song. If you replace the song with the full
     untrimmed file, set MUSIC_START to 37.
   - The seal on the envelope is a flower (no names on it), so the names
     above only change the text on the pages, never the video.
   ========================================================================== */
window.SITE = {
  groom: { en: "Hamza",   ur: "حمزہ" },
  bride: { en: "Anamta",  ur: "انمتا" },

  DEFAULT_LANG: "en",   // "en" or "ur"
  MUSIC_START: 0,        // seconds into song.mp3 (0 = already trimmed)

  text: {
    en: {
      tap: "Tap to open",
      bismillah: "بِسْمِ ٱللَّٰهِ ٱلرَّحْمَٰنِ ٱلرَّحِيمِ",
      salam: "Assalamu Alaikum",
      salamSub: "Two Souls, One Destiny, A Lifetime written by Allah",
      next: "Continue",
      waitTitle: "Something beautiful is coming…",
      waitSub: "Wait a moment…",
      pop: "I already knew it!",
      counter: "Question {n} of 3",
      q: [
        "Do you accept this proposal of nikah?",
        "{bride}, do you accept {groom} as your husband?",
        "For the third time: do you accept this nikah?"
      ],
      yes: "Qubool Hai",
      no: "Ji Nahi",
      tunnelSub: "Two Souls · One Destiny",
      tunnelMain: "Hamza & Anamta",
      home: "Start Again",
      congrats: "Congratulations",
      congratsSub: "Alhamdulillah — the answer is Qubool Hai, three times over.",
      dua: "بَارَكَ اللَّهُ لَكُمَا وَبَارَكَ عَلَيْكُمَا وَجَمَعَ بَيْنَكُمَا فِي خَيْرٍ",
      duaSub: "May Allah bless you both and unite you in goodness.",
      inshallah: "Inshallah"
    },
    ur: {
      tap: "کھولنے کے لیے ٹیپ کریں",
      bismillah: "بِسْمِ ٱللَّٰهِ ٱلرَّحْمَٰنِ ٱلرَّحِيمِ",
      salam: "السلام علیکم",
      salamSub: "دو روحیں، ایک تقدیر، اللہ کی طرف سے لکھی گئی زندگی",
      next: "آگے بڑھیں",
      waitTitle: "کچھ خوبصورت آنے والا ہے…",
      waitSub: "ذرا انتظار کریں…",
      pop: "مجھے پہلے سے معلوم تھا!",
      counter: "سوال {n} از 3",
      q: [
        "کیا آپ کو یہ نکاح قبول ہے؟",
        "کیا آپ {groom} کو اپنے شوہر کے طور پر قبول کرتی ہیں؟",
        "تیسری بار پوچھا جاتا ہے: کیا آپ کو یہ نکاح قبول ہے؟"
      ],
      yes: "قبول ہے",
      no: "جی نہیں",
      tunnelSub: "دو روحیں · ایک تقدیر",
      tunnelMain: "حمزہ اور انمتا",
      home: "دوبارہ شروع کریں",
      congrats: "مبارک ہو",
      congratsSub: "الحمدللہ — جواب قبول ہے، تین بار۔",
      dua: "بَارَكَ اللَّهُ لَكُمَا وَبَارَكَ عَلَيْكُمَا وَجَمَعَ بَيْنَكُمَا فِي خَيْرٍ",
      duaSub: "اللہ آپ دونوں کو برکت دے اور آپ کو خیر میں جمع رکھے۔",
      inshallah: "ان شاء اللہ"
    }
  }
};
