// Default configuration & localStorage persistence for photos, captions, and love letter
window.XmasConfig = (function () {
  const STORAGE_KEY = 'xmas_photo_quest_v1';
  const HISTORY_KEY = 'xmas_gift_history_v1';

  function getDefaultConfig() {
    return {
      introTitle: 'Ối, ảnh của em\nbay mất rồi!',
      introSubtitle:
        'Ông già Noel lỡ tay làm rơi hết. Em lái xe tuần lộc nhặt lại giùm ổng nha.',
      photos: [
        {
          image: window.XmasArt.samplePhotoDataUrl(0),
          caption: 'Ly ca cao nóng ngày đông, uống cạnh em là ấm nhất'
        },
        {
          image: window.XmasArt.samplePhotoDataUrl(1),
          caption: 'Đi dạo dưới trời tuyết rơi cùng nhau nè'
        },
        {
          image: window.XmasArt.samplePhotoDataUrl(2),
          caption: 'Ngồi ngắm cả ngày không chán'
        },
        {
          image: window.XmasArt.samplePhotoDataUrl(3),
          caption: 'Đêm ngắm sao yên bình của tụi mình'
        },
        {
          image: window.XmasArt.samplePhotoDataUrl(4),
          caption: 'Đang nghĩ gì đó? Chắc là lát nữa ăn gì'
        },
        {
          image: window.XmasArt.samplePhotoDataUrl(5),
          caption: 'Nắng hôm đó chiếu đúng người'
        },
        {
          image: window.XmasArt.samplePhotoDataUrl(6),
          caption: 'Đi đâu đó, chờ anh với'
        },
        {
          image: window.XmasArt.samplePhotoDataUrl(7),
          caption: 'Chuyến đi gần nhất của tụi mình'
        }
      ],
      hangingPhotos: Array.from({ length: 14 }, (_, i) =>
        window.XmasArt.samplePhotoDataUrl((i + 3) % 8)
      ),
      letterTitle: 'Gửi em, mùa Noel này',
      letterStamp: window.XmasArt.samplePhotoDataUrl(0),
      letterBody:
        'Cảm ơn em đã luôn ở bên anh, mang thật nhiều niềm vui và sự ấm áp đến cho mỗi ngày trôi qua.\n\nMong rằng mùa Giáng Sinh này và thật nhiều mùa đông sau nữa, tụi mình vẫn sẽ cùng nhau lưu giữ thêm thật nhiều kỷ niệm dễ thương như thế này nhé!\n\nChúc em một mùa Noel thật an lành và hạnh phúc.',
      letterSignature: 'Thương em,\nNgười luôn bên em'
    };
  }

  function load() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return getDefaultConfig();
      const parsed = JSON.parse(raw);
      const def = getDefaultConfig();
      return {
        introTitle: parsed.introTitle || def.introTitle,
        introSubtitle: parsed.introSubtitle || def.introSubtitle,
        photos:
          Array.isArray(parsed.photos) && parsed.photos.length === 8
            ? parsed.photos.map((p, i) => ({
                image: p.image || def.photos[i].image,
                caption: typeof p.caption === 'string' ? p.caption : def.photos[i].caption
              }))
            : def.photos,
        hangingPhotos:
          Array.isArray(parsed.hangingPhotos) && parsed.hangingPhotos.length === 14
            ? parsed.hangingPhotos.map((u, i) => u || def.hangingPhotos[i])
            : def.hangingPhotos,
        letterTitle: parsed.letterTitle || def.letterTitle,
        letterStamp:
          typeof parsed.letterStamp === 'string' ? parsed.letterStamp : def.letterStamp,
        letterBody: parsed.letterBody || def.letterBody,
        letterSignature: parsed.letterSignature || def.letterSignature
      };
    } catch (e) {
      return getDefaultConfig();
    }
  }

  function save(cfg) {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(cfg));
      return true;
    } catch (e) {
      alert('Dung lượng ảnh hơi lớn nên không lưu được hết. Bạn thử chọn ảnh nhẹ hơn chút nhé!');
      return false;
    }
  }

  function reset() {
    localStorage.removeItem(STORAGE_KEY);
    return getDefaultConfig();
  }

  function getHistory() {
    try {
      const raw = localStorage.getItem(HISTORY_KEY);
      const list = raw ? JSON.parse(raw) : [];
      return Array.isArray(list) ? list : [];
    } catch {
      return [];
    }
  }

  function addHistory(entry) {
    try {
      const list = getHistory().filter((item) => item.id !== entry.id);
      list.unshift(entry);
      localStorage.setItem(HISTORY_KEY, JSON.stringify(list.slice(0, 12)));
    } catch {
      // ignore quota errors
    }
  }

  return {
    getDefaultConfig,
    load,
    save,
    reset,
    getHistory,
    addHistory
  };
})();
