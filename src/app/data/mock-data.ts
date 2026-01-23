import { Song, Artist, Album } from '../models/music.models';

export const ARTISTS: Artist[] = [
    {
        id: '1',
        name: 'The Midnight',
        bio: 'Synthwave band from Los Angeles.',
        imageUrl: 'https://images.unsplash.com/photo-1614613535308-eb5fbd3d2c17?w=400&h=400&fit=crop'
    },
    {
        id: '2',
        name: 'Gunship',
        bio: 'British synthwave band formed in 2014.',
        imageUrl: 'https://images.unsplash.com/photo-1493225255756-d9584f8606e9?w=400&h=400&fit=crop'
    },
    {
        id: '3',
        name: 'Armaan Malik',
        bio: 'Indian singer and songwriter.',
        imageUrl: 'https://images.unsplash.com/photo-1549834185-bd9f078a5dfe?w=400&h=400&fit=crop'
    },
    {
        id: '4',
        name: 'Rahul Sipligunj',
        bio: 'Telugu folk and playback singer.',
        imageUrl: 'https://images.unsplash.com/photo-1516280440614-37939bbacd81?w=400&h=400&fit=crop'
    },
    {
        id: '5',
        name: 'Anirudh Ravichander',
        bio: 'Indian music composer and singer.',
        imageUrl: 'https://images.unsplash.com/photo-1470225620780-dba8ba36b745?w=400&h=400&fit=crop'
    },
    {
        id: '6',
        name: 'Arijit Singh',
        bio: 'Indian playback singer.',
        imageUrl: 'https://images.unsplash.com/photo-1520127877998-122c33e8eb38?w=400&h=400&fit=crop'
    },
    {
        id: '7',
        name: 'Vijay Prakash',
        bio: 'Indian playback singer and music composer.',
        imageUrl: 'https://images.unsplash.com/photo-1511735111819-9a3f7709049c?w=400&h=400&fit=crop'
    },
    {
        id: '8',
        name: 'Atul Narukara',
        bio: 'Malayalam folk and playback singer.',
        imageUrl: 'https://images.unsplash.com/photo-1516280440614-37939bbacd81?w=400&h=400&fit=crop'
    }
];

export const ALBUMS: Album[] = [
    {
        id: '101',
        title: 'Endless Summer',
        artistId: '1',
        releaseYear: 2016,
        imageUrl: 'https://images.unsplash.com/photo-1514525253361-bee8d40d743b?w=400&h=400&fit=crop'
    }
];

export const SONGS: Song[] = [
    {
        id: 's4',
        title: 'Butta Bomma',
        artistId: '3',
        artistName: 'Armaan Malik',
        albumId: '103',
        albumTitle: 'Ala Vaikunthapurramuloo',
        duration: 198,
        url: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-4.mp3',
        imageUrl: 'https://images.unsplash.com/photo-1493225255756-d9584f8606e9?w=400&h=400&fit=crop'
    },
    {
        id: 's5',
        title: 'Naatu Naatu',
        artistId: '4',
        artistName: 'Rahul Sipligunj',
        albumId: '104',
        albumTitle: 'RRR',
        duration: 215,
        url: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-8.mp3',
        imageUrl: 'https://images.unsplash.com/photo-1470225620780-dba8ba36b745?w=400&h=400&fit=crop'
    },
    {
        id: 's6',
        title: 'Samajavaragamana',
        artistId: '3',
        artistName: 'Armaan Malik',
        albumId: '103',
        albumTitle: 'Ala Vaikunthapurramuloo',
        duration: 221,
        url: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-5.mp3',
        imageUrl: 'https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4?w=400&h=400&fit=crop'
    },
    {
        id: 's7',
        title: 'Arabic Kuthu',
        artistId: '5',
        artistName: 'Anirudh Ravichander',
        albumId: '105',
        albumTitle: 'Beast',
        duration: 280,
        url: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-6.mp3',
        imageUrl: 'https://images.unsplash.com/photo-1511735111819-9a3f7709049c?w=400&h=400&fit=crop'
    },
    {
        id: 's8',
        title: 'Kesariya',
        artistId: '6',
        artistName: 'Arijit Singh',
        albumId: '106',
        albumTitle: 'Brahmastra',
        duration: 268,
        url: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-7.mp3',
        imageUrl: 'https://images.unsplash.com/photo-1498038432885-c6f3f1b912ee?w=400&h=400&fit=crop'
    },
    {
        id: 's9',
        title: 'Belageddu',
        artistId: '7',
        artistName: 'Vijay Prakash',
        albumId: '107',
        albumTitle: 'Kirik Party',
        duration: 210,
        url: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-9.mp3',
        imageUrl: 'https://images.unsplash.com/photo-1501386761578-eac5c94b800a?w=400&h=400&fit=crop'
    },
    {
        id: 's10',
        title: 'Pala Palli',
        artistId: '8',
        artistName: 'Atul Narukara',
        albumId: '108',
        albumTitle: 'Kaduva',
        duration: 235,
        url: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-10.mp3',
        imageUrl: 'https://images.unsplash.com/photo-1614613535308-eb5fbd3d2c17?w=400&h=400&fit=crop'
    },
    {
        id: 's1',
        title: 'Sunset',
        artistId: '1',
        artistName: 'The Midnight',
        albumId: '101',
        albumTitle: 'Endless Summer',
        duration: 247,
        url: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3',
        imageUrl: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=400&h=400&fit=crop'
    },
    {
        id: 's2',
        title: 'Deep Blue',
        artistId: '1',
        artistName: 'The Midnight',
        albumId: '101',
        albumTitle: 'Endless Summer',
        duration: 210,
        url: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-2.mp3',
        imageUrl: 'https://images.unsplash.com/photo-1505142468610-359e7d316be0?w=400&h=400&fit=crop'
    },
    {
        id: 's3',
        title: 'Dark All Day',
        artistId: '2',
        artistName: 'Gunship',
        albumId: '102',
        albumTitle: 'Dark All Day',
        duration: 280,
        url: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-3.mp3',
        imageUrl: 'https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4?w=400&h=400&fit=crop'
    }
];
