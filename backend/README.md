# UZMED backend qo'shimchalari

Bu papkadagi fayllar jonli serverda `/opt/uzmed/current/core/` ga joylanadi (sayt ommaviy papkasiga emas).

- `fda-translate.cjs` — `POST /api/ai/fda-translate`: dori oynasidagi FDA matnini OpenRouter (google/gemini-3.1-flash-lite) orqali o'zbekchaga tarjima qiladi. Kalit faqat server muhitida; disk keshi `/opt/uzmed/shared/fda-translate-cache`; IP va kunlik limit bor. `server.js` da `premium-flash` yonida ulangan.
