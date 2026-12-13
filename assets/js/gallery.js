// Override the theme's image popup for these galleries only. Do not prefetch originals.
jQuery(function ($) {
  $('[data-gallery]').magnificPopup({
    type: 'image',
    tClose: '关闭（Esc）',
    tLoading: '正在加载原图…',
    gallery: {
      enabled: true,
      preload: [0, 0],
      tPrev: '上一张（←）',
      tNext: '下一张（→）',
      tCounter: '%curr% / %total%'
    },
    image: {
      titleSrc: function (item) {
        return $('<span>').text(item.el.find('img').attr('alt')).html();
      },
      tError: '原图加载失败，<a href="%url%">重新打开</a>'
    }
  });
});
