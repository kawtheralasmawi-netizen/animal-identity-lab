// إعداد المجسمات: ضع ملف GLB داخل assets/models ثم اكتب مساره في file (مثال: 'assets/models/dolphin.glb').
// إذا كان file = null يُستخدم المجسم المؤقت. المفتاح هو معرّف الحيوان المرتبط بالأدلة والتفاعلات.
// size: الحجم الأكبر للمجسم داخل الجهاز | scale: معامل تكبير إضافي | rotation: بالدرجات [x,y,z] | position: إزاحة [x,y,z]
// المجسم المؤقت يواجه المحور +X؛ عدّل rotation حتى يواجه مجسمك اتجاه الكاميرا بشكل مناسب.
export const MODELS={
 dolphin:  {file:'assets/models/dolphin.glb',size:2.6,scale:1,rotation:[0,0,0],position:[0,0,0]},
 shark:    {file:'assets/models/shark.glb',size:2.6,scale:1,rotation:[0,0,0],position:[0,0,0]},
 salamander:{file:'assets/models/salamander.glb',size:2.6,scale:1,rotation:[0,0,0],position:[0,0,0]},
 lizard:   {file:'assets/models/lizard.glb',size:2.6,scale:1,rotation:[0,0,0],position:[0,0,0]}
};
