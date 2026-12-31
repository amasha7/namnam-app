Arabic speech: ElevenLabs eleven_v4, approved Farida voice 6aXW46RTUz6Y2lkBGQ1a. 1429 direct generated Arabic phrase clips; dynamic phrases labeled el_composed_ are assembled from word-aligned excerpts of that same new voice. Nine approved reaction clips are girl_*. Arabic story pages use this same voice with vocalized Fusha scripts and aligned captions. Three active phrases await credits; see docs/pending-elevenlabs.json. Existing English app speech remains stock Jenny; the three newly added English stories use Farida. No pitch or tempo manipulation. Bundled playback with no runtime microphone or speech generation.

Child instruction reliability update: word_bank.json references timed excerpts of the same approved voice, with documented semantic alternatives for unavailable new full phrases. A small number of existing approved story files are bundled again for offline context words. No new speech could be generated for the20 requested lines because the connected provider returned0 remaining credits. Main labels and quantities remain audible using existing recordings. Playback resets position on every repeat and serializes transport operations.

## November 14 guided activities
Common listening requests now use definite nouns and the existing complete recording “ضع التفاحة في السلة.”, and multi-command activities narrate only the current step. Transport waits for an answer before the next category. The formerly 0.26-second sea label was replaced with a longer clear approved-voice excerpt. New health labels, motion phrases and exact trip wording remain tracked in docs/activity-voice-pending.json; the connector rejected generation 7vCbA9yShYsOIUN5a91q with zero credits. Existing approved concept instructions are temporary alternatives, not newly synthesized recordings. The two new picture stories are explicitly shared-reading stories without a fake narration track.

Comparison instruction update: “المس العدد الأكبر” and “المس العدد الأصغر” are continuous offline clips assembled from the existing approved Farida word-bank excerpts (المس، العدد، الأكبر/الأصغر), separated by 60ms. No new voice synthesis or provider call. Source words and timing remain in word_bank.json.

Release 42: comparison questions for every mode use continuous offline files built only from the existing approved Farida recordings and word-bank excerpts. New clips are el_composed_compare42_drag/sign/equal.mp3; touch directions and ordering reuse approved clips. instructions-v42.json is a versioned supplement merged at startup to avoid stale general-manifest caches. An attempted six-line eleven_v4 recording (generation VaY3vVEiX9L97iyE1S0I) failed with zero remaining credits; no generated result was integrated and no voice was changed.

## December 26: «الصورة وحرفها» voiced again, whole lines
New ElevenLabs eleven_v4 recordings in the same approved Farida voice (6aXW46RTUz6Y2lkBGQ1a), one take each, with emotion tags: el_ar_pl_intro (opening), el_ar_pl_name_00–27 (letter names, heard when a letter is picked up; they replace the old letter clips app-wide, including the silent «عين» and «صاد»), el_ar_pl_right_00–27 (letter, picture and how they belong, in one recording with no gap) and el_ar_pl_wrong_00–27 (gentle: which letter this is, try again). el_ar_fix_kura, el_ar_fix_ramadan, el_ar_fix_senses_task and el_ar_fix_board_done replace a silent clip and fill three missing lines. Leading and trailing silence trimmed to 40/80 ms and inner pauses capped near 0.15 s; no pitch or tempo change.
Re-recorded el_ar_pl_name_00, el_ar_pl_right_00 and el_ar_pl_wrong_00 so «ألِف» is said as the letter, not «ألْف» (thousand); the name clip is now «حرف ألِف… ألِف!», the take the owner chose.
Shorter right answers, as the owner asked: el_ar_pl_right_00–27 now say only the letter and the picture («باء… بقرة!»); «ألِف» is said once (el_ar_pl_name_00 cut to the single «ألِف!», and right_00 is that clip, a 0.15 s breath, then «أرنب!»).

## December 26: letter games voiced as whole sentences
Same Farida voice and eleven_v4 model, one take each. el_ar_lt_* (224 clips) cover «صيد الحروف» (fish for a letter or a word's first letter, and a gentle retry for each), «نكتب الحروف العربية» (the instruction with the letter's name, and a cheerful line when it is written) and «فتّش عن الحرف» (find every letter, plain and in all its forms). el_ar_lq_* (56 clips) cover «الحرف والصورة»: the question with the picture's word and the right answer «دال… دجاجة!». The manifest keys are the game's lines joined in order; SpeechLibrary.joinRecorded plays such a run as its one recording. Wrong answers in these games now play el_ar_pl_wrong_NN, which names the letter the child chose.
Rest of the letter games, same voice and model: el_ar_nb_* («نكوّن اسمًا»: the instruction with each child's name, and the name said alone when it is built), el_ar_wb_ask_* («كوّن الكلمة بالعربي»), el_ar_ac_ask_* («أشكال الحرف», with the letter's name), el_ar_gl_ask_* («حديقة الحروف») and el_ar_rd_* («نقرأ كلمات مصورة»: one instruction per mode and word, and a gentle line naming the word that was chosen by mistake). The old «رتّب الحروف لتكتب …» clips are replaced by the nb_ask recordings.

## December 27: numbers, part 1 (counting and quantities)
Same voice and model. el_ar_nw_00–20 (gentle: which number was chosen, try again) and el_ar_nr_00–20 (the number said brightly after a right answer, keyed «أحسنت! N»); el_ar_duck_01–20 (how many ducks to put in the pond, counted noun agreeing with the number); el_ar_dn_00–05 («أين العدد …؟»); el_ar_nj_* (every «قطار الأعداد» instruction, with the number for «قبل» and «بعد»); el_ar_nq_00–08 (counting instructions recorded again with feeling, replacing the flat ones).

## December 27: numbers, parts 2–4
Same voice and model. el_ar_eq_add_AA_BB and el_ar_eq_subtract_AA_BB: the whole sum said joyfully after a right answer, one for each of the 160 sums and differences in «مغامرة الجمع» and «نطرح ونكتشف». el_ar_np_00–09: the instructions of «أكبر ولا أصغر؟», «طابق الرقم», «اسم العدد», «آحاد وعشرات», «قسّم بالتساوي», «عقارب الساعة» and «السوق الصغير», recorded again with feeling.

## December 27: animals, and the «نكتشف» games
Same voice and model. el_ar_dw_NN_ask/right/wrong: «أين …؟», «نعم! إنها …!» and «أوه… هذا …» for every picture of «نكتشف الحيوانات», «نكتشف الطعام», «نكتشف الألوان», «نكتشف الأشكال», «نكتشف جسمي» and «نكتشف عائلتي». el_ar_dx_*: the same for the forest animals. el_ar_mq_*: each matching game's own question; el_ar_mw_*: its gentle retry; el_ar_mr_*, el_ar_mt_* and el_ar_mh_*: one sentence for every right match that teaches the link («البقرة تعطينا الحليب!», «القطار يسير على السكة!», «نعم! إنه الفيل!»).

## December 27: colours, fruits and vegetables (first part)
Same voice and model. el_ar_fv_NN_right/wrong («التفاحة… فاكهة!», «أوه… الطماطم من الخضار. ضعها في سلة الخضار!»), el_ar_cl_* (asking for and naming colours), el_ar_gc_* («ما لون التفاحة؟»), el_ar_pm_* («امزج الأحمر مع الأصفر…»), el_ar_bw_* (fruit and shape names in the books) and el_ar_in_* (lively instructions). The daily generation limit stopped this batch partway; the rest follows.

## December 27: «ابني بالأعواد», the new shapes of its map
Same Farida voice (6aXW46RTUz6Y2lkBGQ1a) and eleven_v4 model, one take each. el_ar_st_rhombus, el_ar_st_plus, el_ar_st_bow, el_ar_st_heart, el_ar_st_fish and el_ar_st_cup: «ابني … زي النموذج» for the six shapes new to the fifteen stages; el_ar_st_name_plus, el_ar_st_name_bow and el_ar_st_name_cup: the shape names «علامة زائد», «فيونكة» and «كأس». Trimmed like the other clips; no pitch or tempo change.

## December 28: colours, fruits and vegetables (rest), and the world, daily-life and puzzle instructions
Same Farida voice (6aXW46RTUz6Y2lkBGQ1a) and eleven_v4 model, one take each, trimmed like the other clips; no pitch or tempo change. The rest of the colour and produce lines (99 clips: el_ar_fv_*, el_ar_cl_*, el_ar_gc_*, el_ar_pm_*, el_ar_bw_*, el_ar_in_*) that the daily limit had stopped, and el_ar_wd_00–51: the instruction of every world, daily-life and puzzle game recorded whole and lively («هَيَّا نُرَتِّبُ! ضَعْ كُلَّ شَيْءٍ فِي مَكَانِهِ الصَّحِيحِ!»).

## December 28: «الحروف العربية» letter cards
Same Farida voice (6aXW46RTUz6Y2lkBGQ1a) and eleven_v4 model, one take, trimmed like the other clips; no pitch or tempo change. The words «صقر» (el_ar_1ad5e594e2ddea0d), «قمر» (el_ar_919ef96a6f025d05) and «هدية» (el_ar_1a7ddae2b77743aa) for the cards of «ص», «ق» and «ه»; every other letter name and card word was already recorded.

## December 29: «الحيوانات» animal cards
Same Farida voice (6aXW46RTUz6Y2lkBGQ1a) and eleven_v4 model, one take, trimmed like the other clips; no pitch or tempo change. «حمار وحشي» (el_ar_c117b7b8249f7585), the name on the owner's zebra card; «وحيد القرن» (el_ar_ec0158100cab1c12), the name on the owner's rhino card; every other animal name was already recorded.

## December 30: «الطيور» bird cards
Same Farida voice (6aXW46RTUz6Y2lkBGQ1a) and eleven_v4 model, one take, trimmed like the other clips; no pitch or tempo change. «كتكوت» (el_ar_c59d0f8f91582376), «بجعة» (el_ar_8253ce6ab827f16c), «حمامة» (el_ar_90765dd85b610e49) and «فلامنجو» (el_ar_735679a11ffa7c24), the names on the owner's chick, swan, pigeon and flamingo cards; every other bird name was already recorded.
«نورس» (el_ar_c163500717eceba0) and «غراب» (el_ar_a71bafef3a41cc3e), the names on the owner's seagull and crow cards, the same way.

## December 30: «الكائنات البحرية» sea cards
Same Farida voice (6aXW46RTUz6Y2lkBGQ1a) and eleven_v4 model, one take, trimmed like the other clips; no pitch or tempo change. «فرس البحر» (el_ar_2e7a35d1e0c9ce42) and «روبيان» (el_ar_169bae53ffe63ff2), the names on the owner's seahorse and shrimp cards; every other sea name was already recorded.

## December 30: «عائلتي» family cards
Same Farida voice (6aXW46RTUz6Y2lkBGQ1a) and eleven_v4 model, one take, trimmed like the other clips; no pitch or tempo change. The words on the owner's family cards: «أمي» (el_ar_957b398a759b6bb3), «أبي» (el_ar_e3059a53dc3af9a7), «أخي» (el_ar_e957244b674a3eb2), «أختي» (el_ar_99c039a406e214b6), «جدي» (el_ar_bdcabee1f1bd527b), «جدتي» (el_ar_02312dd6f4e0c12e).

## December 30: «الفواكه» fruit cards
Same Farida voice (6aXW46RTUz6Y2lkBGQ1a) and eleven_v4 model, one take, trimmed like the other clips; no pitch or tempo change. «برتقال» (el_ar_62e0c7bebbaee518), the name on the owner's orange card; every other fruit name was already recorded.

## December 30: «الخضراوات» vegetable cards
Same Farida voice (6aXW46RTUz6Y2lkBGQ1a) and eleven_v4 model, one take, trimmed like the other clips; no pitch or tempo change. «ملفوف» (el_ar_0b0699abb6ba80dd), the name on the owner's cabbage card; every other vegetable name was already recorded.

## December 30: «أجزاء الجسم» body cards
Same Farida voice (6aXW46RTUz6Y2lkBGQ1a) and eleven_v4 model, one take, trimmed like the other clips; no pitch or tempo change. The names on the owner's body cards that had no recording yet: «ظهر» (el_ar_b6d64deb9b294811), «بطن» (el_ar_83d03e34737febf2), «أصابع» (el_ar_427fdab53563b5fa), «كوع» (el_ar_35c583300d5eb089), «ركبة» (el_ar_b49d2a7af15b678e).

## December 31: «أجزاء الجسم» neck card
Same Farida voice (6aXW46RTUz6Y2lkBGQ1a) and eleven_v4 model, one take, trimmed like the other clips; no pitch or tempo change. «رقبة» (el_ar_3c977a9a98dfb9fc), the name on the owner's neck card; «قدم» was already recorded.

## December 31: «الألوان» colour cards
Same Farida voice (6aXW46RTUz6Y2lkBGQ1a) and eleven_v4 model, one take each, trimmed like the other clips; no pitch or tempo change. «لافندر» (el_ar_10573e07b4025fac), «كحلي» (el_ar_2c216de971c483e5), «بيج» (el_ar_7ec8943cb7ac7279): the three colour names on the owner's colour cards that had no recording yet.

## December 31: «الأشكال الهندسية» shape cards
Same Farida voice (6aXW46RTUz6Y2lkBGQ1a) and eleven_v4 model, one take each, trimmed like the other clips; no pitch or tempo change. «مكعب» (el_ar_091e307754f7fbfe), «مخروط» (el_ar_0fadc45d169a8ee6), «أسطوانة» (el_ar_513caa1d4e9090e5), «هرم» (el_ar_41ebfaef266d5763), «متوازي المستطيلات» (el_ar_dbef7af7b80c5992): the shape names on the owner's shape cards that had no recording yet.

## December 31: «المهن والوظائف» job cards
Same Farida voice (6aXW46RTUz6Y2lkBGQ1a) and eleven_v4 model, one take each, trimmed like the other clips; no pitch or tempo change. «طبيب» (el_ar_3bc9b7054ba47bc8), «ممرضة» (el_ar_74b6d20a5644178e), «رجل إطفاء» (el_ar_cf4caf36b6380f82), «رائد فضاء» (el_ar_9a3c86887805f788), «طباخ» (el_ar_43f447480d2c3826), «صياد» (el_ar_13de2eea6ca7f93f), «خبّاز» (el_ar_7707c3f93554d2c4), «مهندس» (el_ar_b14bd3e5d7080bbe), «نجّار» (el_ar_0389be2b6042e3c9), «ميكانيكي» (el_ar_9d811768b30d7e09), «قبطان» (el_ar_c578524ee8c85942), «سائق» (el_ar_856d15b1234886ae): the job names on the owner's job cards that had no recording yet («طباخ» and «صياد» were voiced with their shadda so they are read طبّاخ and صيّاد).

## December 31: «الملابس» clothes cards
Same Farida voice (6aXW46RTUz6Y2lkBGQ1a) and eleven_v4 model, one take each, voiced from the fully vowelled word so it is read right, trimmed like the other clips; no pitch or tempo change. «قميص» (el_ar_1764cbd8800c426a), «بنطال» (el_ar_7b9ba4de0dbdc240), «فستان» (el_ar_dd97acebe2b40d93), «تنورة» (el_ar_8950f0651a1a327a), «جاكيت» (el_ar_63c1f38384b3a1c2), «بيجامة» (el_ar_415695bf53733b91), «شورت» (el_ar_722d45a86171614e), «قفازات» (el_ar_a4bb7f7f7082baf4), «جوارب» (el_ar_f0d9cbba17aa05f3), «حذاء» (el_ar_bff4bc0ae505e051): the clothes on the owner's clothes cards that had no recording yet («معطف», «قبعة» and «حقيبة» already had one).

## December 31: «المأكولات والمشروبات» food cards
Same Farida voice (6aXW46RTUz6Y2lkBGQ1a) and eleven_v4 model, one take each, voiced from the fully vowelled word so it is read right, trimmed like the other clips; no pitch or tempo change. «مكرونة» (el_ar_9669dae9e925e784), «دجاج» (el_ar_26341a69ae8a5573), «لحم» (el_ar_03a8e793792a30e7), «سمك» (el_ar_2b7d54ce3b204558), «بيض» (el_ar_0c0c172c5cf4af50), «عدس» (el_ar_7e785733774aac07), «سلطة» (el_ar_6ef1faed18a4fa81), «شوربة» (el_ar_f71f17923a075874), «زبادي» (el_ar_5c6b9ea73ed5e2ba), «عسل» (el_ar_540a8e4db52c0129), «مربى» (el_ar_0f1d5123a4f2c82e), «شوكولاتة» (el_ar_3429d8b1f1f7b068), «كعكة» (el_ar_49d7f6d33e6f2684), «كرواسون» (el_ar_094f28c165532e49), «آيس كريم» (el_ar_f7949254a06d8a12): the foods and drinks on the owner's food cards that had no recording yet («أرز», «خبز», «بيتزا», «جبن», «بسكويت», «حليب» and «ماء» already had one).

## December 31: clean word beginnings
No new speech generated. The 1315 Farida clips whose original takes were kept are cut again from those takes with a gentler start: up to 150 ms kept before the voice (threshold −60 dB instead of −45 dB), so soft first letters such as «ث», «ف», «ه» and «ح» are no longer clipped; inner pauses capped as before. Every other Arabic clip (1686 files) that began within 120 ms of the voice gets a short silence before it, so the device's audio start never swallows the first sound. word_bank.json excerpt times are moved by the same amount, starting 30 ms earlier. No pitch or tempo change; same voice.

## December 31: «حِصان», «قمر» and «هاء» in standard Arabic
Same Farida voice (6aXW46RTUz6Y2lkBGQ1a) and eleven_v4 model, one take each, the fully vowelled text with the direction to speak classical Modern Standard Arabic, so «حِصان» has kasra, «قمر» has a clear qaf and «هاء» is said in full. Trimmed the clean way (150 ms before the voice, at least 120 ms lead); where the letter name came out twice only the first is kept. No pitch or tempo change. «الحرف والصورة»: el_ar_lq_ask_05, el_ar_lq_right_05, el_ar_lq_ask_20, el_ar_lq_right_20, el_ar_lq_ask_25, el_ar_lq_right_25; letter names and hints: el_ar_pl_name_20 («قاف»), el_ar_pl_wrong_20, el_ar_pl_name_25 («هاء»), el_ar_pl_wrong_25; words: «حصان» (el_ar_7d82449e4687ffa4, word_bank excerpt moved to match), «قمر» (el_ar_919ef96a6f025d05), «هدية» (el_ar_1a7ddae2b77743aa).

## December 31: «جَمَل» with fatha and a voiced jeem
Same Farida voice and eleven_v4 model, one take each, fully vowelled, with the direction to speak classical Modern Standard Arabic: «جمل» (el_ar_0159cdb6a9e3be5f, word_bank excerpt moved to match), «الحرف والصورة» question el_ar_lq_ask_04 and answer el_ar_lq_right_04. Trimmed the clean way; no pitch or tempo change.

The owner heard «جمل» still with damma in that take; it is voiced again from «جَمَلْ» with no direction (the take she chose), and the question and answer the same way: el_ar_0159cdb6a9e3be5f, el_ar_lq_ask_04, el_ar_lq_right_04.

## «نكوِّن الكلمة»: question re-recorded as «هيا نكتب كلمة …» (2026-12-31)

el_ar_wb_ask_00 … el_ar_wb_ask_27 were re-recorded with the same voice (Farida), model and flow, one take each, from fully vowelled prompts «[cheerful] هَيَّا نَكْتُبُ كَلِمَةَ <word>!» (جمل written «جَمَلْ»). Each clip was retrimmed and its lead padded to 120 ms. The on-screen instruction and the manifest keys now read «نكتب الكلمة التي تصف الصورة».

el_ar_wb_ask_03 (ثعلب) is back to its own take. el_ar_wb_ask_04 (جمل) was rebuilt with no new recording: «هَيَّا نَكْتُبُ كَلِمَةَ» from its own take, joined to the word «جَمَل» from el_ar_0159cdb6a9e3be5f (the clip heard when the word is built), retrimmed and padded to 120 ms.

el_ar_wb_ask_08: «نكوِّن الكلمة» now builds «ذراع» (arm picture) in place of «ذرة». No new recording: «هَيَّا نَكْتُبُ كَلِمَةَ» from the ذرة take, joined to the recorded word «ذراع» (el_ar_fdb8952ea61a1e6c), retrimmed and padded to 120 ms.

el_ar_c407c8cc48e0f239 («قطار») and el_ar_9f23e5b0616fafaa («قارب») were re-recorded with the same voice (Farida), model and flow, one take each, from the vowelled prompts «[clear, cheerful] قِطَار» and «[clear, cheerful] قَارِب»: the old «قطار» clip had lost its first «ق» and the old «قارب» clip was almost silent. Each clip was retrimmed and its lead padded to 120 ms.
