const https = require('https');
const fs = require('fs');

const songsToFetch = [
    { term: 'Kesariya Arijit Singh', id: 's1', genre: 'Hindi' },
    { term: 'Srivalli Sid Sriram', id: 's2', genre: 'Telugu' },
    { term: 'Arabic Kuthu Anirudh', id: 's3', genre: 'Tamil' },
    { term: 'Ra Ra Rakkamma', id: 's4', genre: 'Kannada' },
    { term: 'Malare Vijay Yesudas', id: 's5', genre: 'Malayalam' },
    { term: 'Tum Hi Ho Arijit Singh', id: 's6', genre: 'Hindi' },
    { term: 'Param Sundari Mimi', id: 's7', genre: 'Hindi' },
    { term: 'Naatu Naatu RRR', id: 's8', genre: 'Telugu' },
    { term: 'Why This Kolaveri Di', id: 's9', genre: 'Tamil' },
    { term: 'Jai Ho Slumdog Millionaire', id: 's10', genre: 'Hindi' },
    { term: 'Kaavaalaa Jailer', id: 's11', genre: 'Tamil' },
    { term: 'Pasoori Coke Studio', id: 's12', genre: 'Urdu' },
    { term: 'Singara Siriye Kantara', id: 's13', genre: 'Kannada' },
    { term: 'Oo Antava Pushpa', id: 's14', genre: 'Telugu' },
    { term: 'Apna Bana Le Bhediya', id: 's15', genre: 'Hindi' },
    { term: 'Chaleya Jawan', id: 's16', genre: 'Hindi' },
    { term: 'Halamathi Habibo Beast', id: 's17', genre: 'Tamil' },
    { term: 'Kantara Varaha Roopam', id: 's18', genre: 'Kannada' },
    { term: 'Jhoome Jo Pathaan', id: 's19', genre: 'Hindi' },
    { term: 'Darshana Hridayam', id: 's20', genre: 'Malayalam' },
    { term: 'Enjoy Enjaami', id: 's21', genre: 'Tamil' },
    { term: 'Rowdy Baby Maari 2', id: 's22', genre: 'Tamil' },
    { term: 'Butta Bomma Ala Vaikunthapurramuloo', id: 's23', genre: 'Telugu' },
    { term: 'Samajavaragamana Ala Vaikunthapurramuloo', id: 's24', genre: 'Telugu' },
    { term: 'Gerua Dilwale', id: 's25', genre: 'Hindi' }
];

const artistsMap = {}; // To deduplicate artists

async function searchItunes(term) {
    return new Promise((resolve, reject) => {
        const url = `https://itunes.apple.com/search?term=${encodeURIComponent(term)}&limit=1&media=music`;
        https.get(url, (res) => {
            let data = '';
            res.on('data', (chunk) => data += chunk);
            res.on('end', () => {
                try {
                    const result = JSON.parse(data);
                    resolve(result.results && result.results.length > 0 ? result.results[0] : null);
                } catch (e) {
                    console.error(e);
                    resolve(null);
                }
            });
        }).on('error', (err) => {
            console.error(err);
            resolve(null);
        });
    });
}

function getHighResArtwork(url) {
    if (!url) return 'https://via.placeholder.com/500?text=Music';
    // iTunes usually returns 100x100, replace with 600x600 for high qual
    return url.replace('100x100bb.jpg', '600x600bb.jpg');
}

async function main() {
    const songs = [];
    const artists = [];
    const albums = [];

    for (const item of songsToFetch) {
        console.log(`Searching for ${item.term}...`);
        const track = await searchItunes(item.term);

        if (track) {
            console.log(`Found: ${track.trackName} by ${track.artistName}`);

            const artistId = `a_${track.artistId}`;
            const albumId = `al_${track.collectionId}`;

            songs.push({
                id: item.id,
                title: track.trackName,
                artistId: artistId,
                artistName: track.artistName,
                albumId: albumId,
                albumTitle: track.collectionName,
                duration: Math.round(track.trackTimeMillis / 1000),
                url: track.previewUrl, // The 30s preview URL!
                imageUrl: getHighResArtwork(track.artworkUrl100),
                genre: item.genre
            });

            if (!artistsMap[artistId]) {
                artistsMap[artistId] = {
                    id: artistId,
                    name: track.artistName,
                    bio: `Popular artist known for ${track.primaryGenreName}.`,
                    imageUrl: getHighResArtwork(track.artworkUrl100) // Use album art as placeholder for artist if needed
                };
            }

            // Add album if not exists (simple check)
            if (!albums.some(a => a.id === albumId)) {
                albums.push({
                    id: albumId,
                    title: track.collectionName,
                    artistId: artistId,
                    releaseYear: new Date(track.releaseDate).getFullYear(),
                    imageUrl: getHighResArtwork(track.artworkUrl100)
                });
            }

        } else {
            console.log(`No results for ${item.term}`);
        }
    }

    const result = {
        songs: songs,
        artists: Object.values(artistsMap),
        albums: albums
    };

    fs.writeFileSync('src/m.json', JSON.stringify(result, null, 2));
    fs.writeFileSync('public/assets/music-data.json', JSON.stringify(result, null, 2));
    console.log('Data generated successfully!');
}

main();
