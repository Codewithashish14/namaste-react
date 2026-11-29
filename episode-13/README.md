# Namaste React 🚀


# Parcel
- Dev Build
- Local Server
- HMR = Hot Module Replacement
- File Watching Algorithm - written in C++
- Caching - Faster Builds
- Image Optimization
- Minification
- Bundling
- Compress
- Consistent Hashing
- Code Splitting
- Differential Bundling - Support older browsers
- Diagnostic
- Error Handling
- HTTPs
- Tree Shaking
- Different dev and production bundles


# Namaste Food

/**
 * Header
 * --Logo
 * --Nav items
 * Body
 * --Search
 * --Restaurant Container
 * --Restaurant Card
 *    --Image
 *    --Name of Restaurant, Star Rating, Cusines, delivery time, Cost for two
 * Footer
 * --Copyright
 * --Links
 * --Address
 * --Contact
 */


 # There are two types of export/Import :-
 - Default Export/Import
   export default Component;
   import Component from "path";


 - Named Export/Import
   export const Component;
   import {Component} from "path";


   # State variable - Super Powerful variable
   - const [name] = useState();

   # React Hooks
    - (Normal JS utility functions)


# Two very important React Hooks are:-
- useState() - Superpowerful State Variables in React
- useEffect()


# SuperPowerful State Variable
- Whenever a state variable updates, React rerenders the Components.(imp)

# How React Works?
- When Something change on the UI it is known as Reconvciliation(It was introduced in React 16).
- It uses Reconciliation Algorithm (It is also known as React Fibre?)
  - React Creates Virtual DOM(It is just a representation of an actual DOM) of original UI.
  - Virtual DOM is nothing but a normal javaScript Object.



  # Diff Algorithm:
  - It find out the difference between two virtual DOMs. The updated virtual DOMs and previous virtual DOMs.


  # Array Distructuring:

  <!--  const [filteredRes, setFilteredRes] = useState(resList); -->
   
   const arr = useState(resList);
   <!-- const [filteredRes, setFilteredRes] = arr; -->

   const filteredRes = arr[0];
   const setFilteredRes = arr[1];


   # Monolithic Architecture :
   - 1 big file with all the code

   # Microservices Architecture :
   - multiple small files with different functionalities

   # Seperation of Concerns:
   - dividing the application into smaller, manageable parts and it follows the principle of single responsibility. Each component should have a single responsibility and should not be concerned with other parts of the application. This makes the code more maintainable and easier to understand.

   # There are Two approaches to make  an API calls:-
    1. First make API calls then render the website.
    2. First render website then make API calls then again rerender the website. In React we will always be using this approach.This approach gives better UX.


   # 2 types of Routing in wen apps:
    - Client side Routing: without any network call, just load the component(That's why it is known as single page application)
    - Server side Routing: make a network call to aboutus.html, fetches that html and render it onto the web page.


   # Mounting

     - Parent Constructor
     - Parent Render

     - Ashish (class)Child Constructor
     - Ashish (class)Child Render

     - Alice (class)Child Constructor
     - Alice (class)Child Render

    <DOM UPDATED - IN SINGLE BATCH>
    - Ashish (class)Child ComponentDidMount
    - Alice (class)Child ComponentDidMount

    - Parent ComponentDidMount


  # Lifting the state up :-
   - It is a technique in React where we move the state from a child component to a common parent component so that the state can be shared among multiple child components. In this case, we are lifting the state up from RestaurantCategory to RestaurantMenu so that we can control which category is open from the parent component.




# Redux Toolkit
 - Install @reduxjs/toolkit and react-redux
 - Build our store
 - Connect our store to our app
 - Slice (cartSlice)
 - dispach(action)
 - Selector


 # Types of testing (developer)
  - Unit Testing :- Testing one react component in isolation
  - Integration Testing :- Testing the integration of the component
  - End to End Testing - e2e testing :- Testing a React application as soon as the user lands on the website to the user leaves the website

- React Testing Library builds on top of DOM Testing Library.
- React Testing Library uses something called JEST.


# Setting up Testing in our app
 - Install React Testing Library
 - Installed jest
 - Install Babel dependencies
 - Configure Babel
 - Configure Parcel Config file to disable default babel transpilation
 - Jest configuration (npm init jest@latest)
 - Install jsdom library
 - Install @babel/preset-react - to make JSX work in test cases
 - Include @babel/preset-react inside my babel config
 - Install @testing-library/jest-dom