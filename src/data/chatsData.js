const defaultAvatar =
  "data:image/svg+xml;utf8,<svg xmlns='http://w3.org' viewBox='0 0 212 212'><path fill='%23DFE5E7' d='M106 0C47.5 0 0 47.5 0 106s47.5 106 106 106 106-47.5 106-106S164.5 0 106 0z'/><path fill='%23FFF' d='M106 54c-16.6 0-30 13.4-30 30s13.4 30 30 30 30-13.4 30-30-13.4-30-30-30zm0 81c-23.3 0-43.6 12.1-55.2 30.3 14.5 16.4 35.7 26.7 59.2 26.7 21.6 0 41.3-8.7 55.6-22.8-11.2-20.3-32.8-34.2-59.6-34.2z'/></svg>";

export const initialChats = [
  {
    id: "1",
    name: "Mamá",
    avatar: defaultAvatar,
    status: "En línea",
    messages: [
      { id: 101, text: "Hola hijo, ¿cómo vas con el trabajo final?", sender: "them", time: "18:30" },
      { id: 102, text: "¡Hola ma! Ahí arrancando con React paso a paso", sender: "me", time: "18:32" }
    ]
  },
  {
    id: "2",
    name: "Grupo Facultad",
    avatar: defaultAvatar,
    status: "Ana, Lucas, Tú",
    messages: [
      { id: 201, text: "¿Alguien sabe hasta cuándo hay tiempo para entregar?", sender: "them", time: "19:00" },
      { id: 202, text: "Hay que subirlo a GitHub y Vercel", sender: "me", time: "19:05" }
    ]
  },
  {
    id: "3",
    name: "Lucas",
    avatar: defaultAvatar,
    status: "Últ. vez hoy a las 17:45",
    messages: [
      { id: 301, text: "¿Sale fulbito el viernes?", sender: "them", time: "17:45" }
    ]
  }
];
