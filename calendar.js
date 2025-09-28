document.addEventListener('DOMContentLoaded', function () {
  const calendarEl = document.getElementById('calendar');

  const calendar = new FullCalendar.Calendar(calendarEl, {
    initialView: 'dayGridMonth',
    locale: 'ja',
    events: function(fetchInfo, successCallback, failureCallback) {
      fetch('./events.json')
        .then(response => response.json())
        .then(data => {
          const events = data.map(item => ({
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
      return {
      html: `<div class="fc-custom-event">
             <span>${arg.event.title}</span></br>
        
             <span>${arg.event.extendedProps.org}</span>
                 </div>`
      };
    },
    eventClick: function(info) {
      
      window.location.href = './list.html?title='+info.event.title;
      
    }
  });

  calendar.render();
});
