# Geo SW - Cruises in the Star Wars World

This MVP SPA is called **GEO-SW** which stands for **Geolocation Star Wars**. It consumes the API https://swapi.dev/ to display data about the Star Wars planets.

Data is displayed using a pagination of 10 objects. The user can search for a specific planet name, climate or terrain and he has the ability to mark planets as favorite destination (currently state is not persisted).

The app is designed to be accessible for Desktop and Mobile.

## Technology

- React
- TypeScript
- Vite
- Tailwind
- ReactQuery aka TanStack Query

## Get started

`cd geo-sw`

`npm i`

`npm run dev`

Open `http://localhost:5173/` to see the app locally.

## Work in Progress

Below are some of my non exhaustive thoughts:

- Add a testing strategy
- Add filters, I only added some of the ui
- Optimize data fetching (currently having a useQuery and a useInfiniteQuery)
- etc...

## View of the app

I added some screenshots of the app in the `./src/assets/views` folder.

Desktop view:

![screenshot of the app](./src/assets/views/desktop-view.png)

Mobile view:

![screenshot of the app](./src/assets/views/mobile-view.png)
