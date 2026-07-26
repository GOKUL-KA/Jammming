import songsList from '../dummyData/songs.json' with {type: 'json'}

async function getSongs() {
  const random = Math.floor(Math.random() * songsList.length);
  return songsList[random];
}

console.log(await getSongs())

export {getSongs};
