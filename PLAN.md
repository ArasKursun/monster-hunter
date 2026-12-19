# Monster Hunter

## V1

Monster Hunter is a project similar to Mapty where you have a map and can see certain places on it like supermarkets, gas stations, vending machines, kiosks, etc that might contain a monster energy drink. These should be represented as markers on the map just like in Mapty. You should be able to click on them and see theor data on the side of the app. Each location should contain some data about what monsters there are and the user should be able to see them and add/delete monster flavors. I'd like to keep the first version extremely simple and don't want to add any backend or anything.

### More about the UI

Like I said I want it to look very similar to mapty.netlify.app. There should be a big map and a small sidebar on the left where users can see their selected location and it's data. There the user should be able to see first the available monsters with images in a grid format. Every image should show a trash bin icon when hovered to let the user delete it when it's clicked. The images should be square with round borders and should be small so that around 3-4 fit in a grid row. Below the grid of monsters there should be a small form showing the monster's data that can be submitted to update it. This form should only show if the user has selected a monster by clicking on the image of the monster in the grid. Below it there should be yet another form that lets the user add another monster for that place. Some data that can be in both forms should be the name of the monster (OG Monster, Ultra White, Mango Loco, Pipeline Punch, etc. the user can type name), a link to the monsters image, an optional extra info box (if there is no optinal info in the first form it should say No Data or smth) and more can be added in future versions but I want to keep it simple.

## Features I want to implement very soon in future versions

-Local Storage to store monster energy data
-Bookmarks to not lose track of locations that you can click on and it'll take you to the location and open the location on the sidebar.
-Convert the JS into TS
-Responsitivity

## Tech Stack

-React (Vite) as the main library
-Tailwind css for styling
-React Leaflet for the map (I don't know how to use it)
-JavaScript instead of TypeScript

## Very Important

I'm not very good at react although I know most of the fundamentals other than useEffect and I want to use this project to get much better at react and try project based learning. Like I've said in the CLAUDE.md I want you to act as a tutor and not someone who just writes all the code. I want you to write very good documentation that's concise and lets someone see what each part of the application does. Please do not install a bunch of random modules or write hundreds of lines of instead really focus on teaching and helping me learn. When I ask you to write some parts (Like the map with React Leaflet) I want you to not just explain what you did but go through it with me and help me really get what each part does since it's not just boilerplate but actually very important application logic. First I want to start with the basic static parts of the website like getting the map working and just seeing the UI and then we can get to the other parts. I also haven't used tailwind much so it's also quite new to me so please focus on explaining that too instead of writing a bunch of classes. I want to write lots of code myself so during the project don't write code to finish unless I say so and really help me with complex details like rendering those markers and stuff and how to do things theoretically. Also please make sure we end up with a good architecture and help me seperate stuff well.
