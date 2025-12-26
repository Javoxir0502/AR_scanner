import { component$, useVisibleTask$ } from '@builder.io/qwik';

export default component$(() => {
  // Bu qism brauzer yuklangandan keyin ishlaydi
  useVisibleTask$(() => {
    // AR sozlamalari bu yerda bo'ladi
  });

  return (
    <div class="relative w-full h-screen overflow-hidden">
      {/* Tailwind orqali UI qismi */}
      <div class="absolute top-4 left-4 z-10 bg-white/80 p-4 rounded-xl shadow-lg">
        <h1 class="text-xl font-bold text-blue-600">AR Logo Viewer</h1>
        <p class="text-sm">Logotipni kameraga ko'rsating</p>
      </div>

      {/* AR Sahna */}
      <a-scene 
        mindar-image="imageTargetSrc: /targets.mind;" 
        color-space="sRGB" 
        renderer="colorManagement: true, physicallyCorrectLights" 
        vr-mode-ui="enabled: false" 
        device-orientation-permission-ui="enabled: false"
      >
        <a-assets>
          {/* Blenderdan chiqqan model */}
          <a-asset-item id="myModel" src="/model.glb"></a-asset-item>
        </a-assets>

        <a-camera position="0 0 0" look-controls="enabled: false"></a-camera>

        {/* targetIndex: 0 - bu sizning .mind faylingizdagi birinchi rasm */}
        <a-entity mindar-image-target="targetIndex: 0">
          <a-gltf-model 
            src="#myModel" 
            rotation="0 0 0" 
            position="0 0 0" 
            scale="0.5 0.5 0.5"
          ></a-gltf-model>
        </a-entity>
      </a-scene>
    </div>
  );
});