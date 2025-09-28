document.addEventListener('DOMContentLoaded', function () {
  fetch('events.json')
    .then(response => response.json())
    .then(data => {
      const calendarEl = document.getElementById('calendar');

      const calendar = new FullCalendar.Calendar(calendarEl, {
        locale: 'ja',
        initialView: 'dayGridMonth',
        events: data.map(event => ({
          title: event.title,
          start: event.start,
          extendedProps: {
            pref: event.pref,
            org: event.org,
            place: event.place
          }
        })),
        eventDidMount: function(info) {
          // 例：ツールチップに詳細表示（任意）
          const props = info.event.extendedProps;
          info.el.title = `${props.pref}・${props.org}・${props.place}`;
        }
      });

      calendar.render();
    })
    .catch(error => {
      console.error('イベントの読み込みに失敗しました:', error);
    });
});
