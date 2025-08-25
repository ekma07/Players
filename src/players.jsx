import maneImg from './assets/images/Sadio Mané.jpeg';
import koulibalyImg from './assets/images/Kalidou Koulibaly.jpg';
import mendyImg from './assets/images/Edouard Mendy.jpg';
import sarrImg from './assets/images/Ismaila Sarr.jpg';

const players = [
  {
    name: "Sadio Mané",
    team: "Al Nassr",
    nationality: "Sénégal",
    jerseyNumber: 10,
    age: 31,
    image: maneImg,
    imagePosition: 'center top'
  },
  {
    name: "Kalidou Koulibaly",
    team: "Al Hilal",
    nationality: "Sénégal",
    jerseyNumber: 26,
    age: 32,
    image: koulibalyImg,
    imagePosition: 'center top'
  },
  {
    name: "Edouard Mendy",
    team: "Chelsea",
    nationality: "Sénégal",
    jerseyNumber: 16,
    age: 31,
    image: mendyImg
  },
  {
    name: "Ismaïla Sarr",
    team: "Watford",
    nationality: "Sénégal",
    jerseyNumber: 7,
    age: 25,
    image: sarrImg
  }
];

export default players;
