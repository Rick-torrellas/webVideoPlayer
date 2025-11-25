export default function videoPlayer(videoID,milisegundos=5000) {
// Identificador único para este video (es crucial si tienes varios videos)
console.log("videoPlayer")
const video = document.getElementById(videoID);

if (!video) {
      console.error(`Elemento de video no encontrado con ID: ${videoID}`);
      return;
  }

let saveInterval;

_getSavedPosition(video,videoID);

_initSavePositionInPlay(video,videoID,saveInterval,milisegundos);

_stopSavePositionInStopFinish(video,videoID,saveInterval);
}

function _getSavedPosition(video,videoID) {
    // Obtener la posición guardada
const savedTime = localStorage.getItem(`videoPosition_${videoID}`);

video.addEventListener('loadedmetadata', () => {
  if (savedTime) {
    const timeToResume = parseFloat(savedTime);

    if (timeToResume > 0 && timeToResume < video.duration) {
      // Establecer la posición de reproducción
      video.currentTime = timeToResume; 
      
      // Mostrar un mensaje o un botón "Reanudar" (similar a Netflix)
      //showResumePrompt(timeToResume); 
    }
  }
});

//
}

// Función para guardar el tiempo
function _savePlaybackPosition(video,videoID) {
  const currentTime = video.currentTime;
  try {
    // Almacenamos el tiempo de reproducción en el almacenamiento local
    localStorage.setItem(`videoPosition_${videoID}`, currentTime);
    console.log(`Posición guardada: ${currentTime} segundos.`);
  } catch (e) {
    console.error("No se pudo guardar la posición en localStorage:", e);
  }
}


function _initSavePositionInPlay(video,videoID,saveInterval,milisegundos) {
// Iniciar el guardado periódico cuando el video comienza a reproducirse
video.addEventListener('play', () => {
  // Guardamos cada 5 segundos
  saveInterval = setInterval(() => {
      _savePlaybackPosition(video, videoID);
    }, milisegundos); 
});
}

function _stopSavePositionInStopFinish(video,videoID,saveInterval) {
// Detener el guardado cuando el video se pausa o termina
video.addEventListener('pause', () => {
  clearInterval(saveInterval);
  // Guardamos una última vez al pausar para mayor precisión
  _savePlaybackPosition(video, videoID); 
});
}
