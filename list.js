document.addEventListener('DOMContentLoaded', function () {
  const calendarEl = document.getElementById('calendar');
      
  const urlParams = new URLSearchParams(window.location.search);
  const rawTitle = urlParams.get('title');
  const titleFilter = rawTitle ? decodeURIComponent(rawTitle) : null;
  console.log(titleFilter);

  const calendar = new FullCalendar.Calendar(calendarEl, {
    initialView: 'listYear',
    locale: 'ja', // 日本語表示
    height: 'auto',
    headerToolbar: {
      left: 'prev,next myCustomButton',
      center: 'title',
      right: 'listYear,listMonth'
    },
    datesSet: function(info) {
      const titleEl = document.querySelector('.fc-toolbar-title');
      if(titleEl){
        const originalTitle = info.view.title;
        titleEl.innerHTML = `${titleFilter}<br>${originalTitle}`;
      }
    },
    customButtons: {
      myCustomButton: {
        text: 'Calendar',
        click: function () {
          window.location.href = './index.html';
        }
      }
    },
    buttonText: {
      listYear: 'Year',
      listMonth: 'Month'
    },
    events: function(fetchInfo, successCallback, failureCallback) {
      fetch('./events.json')
      .then(response => response.json())
      .then(data => {
        const events = data
        .filter(item => item.title === titleFilter)
        .map(item => ({
          title: item.title,
          start: item.start,
          extendedProps: {
            pref: item.pref,
            org: item.org,
            place: item.place
          }
        }));
        successCallback(events);
      })
      .catch(error => failureCallback(error));
    },
    eventContent: function(arg) {
      const date = new Date(arg.event.start);
      const hhmm = date.toLocaleTimeString('ja-JP',{
        hour:'2-digit',
        minute: '2-digit',
        hour12: false
      });
      return {
      html: `<div class="fc-custom-event">
             <span>${arg.event.extendedProps.org}</span>
             <span>${arg.event.extendedProps.pref}</span>   
             <span>${arg.event.extendedProps.place}</span>
             <span>　</span>
             <span>${hhmm}開始</span>
                 </div>`
      };
    },
     eventDidMount: function (info) {
      if (info.event.title !== titleFilter) {
        info.el.style.display = 'none';
      }
    }
  });

      calendar.render();
});
