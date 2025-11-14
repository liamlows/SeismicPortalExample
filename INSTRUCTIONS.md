# Front End Developer Take Home

Create a simple dashboard to monitor seismic activity using the endpoints from [SeismicPortal](https://www.seismicportal.eu/webservices.html). The general idea is to demonstrate Front-End development skills while connecting to and displaying live data in a user friendly way.

Some key concepts this covers are:
- Front-End Web Frameworks
- Responsive design
- API Interaction (Websockets + RESTful)
- Unit Testing
- Git

## Technologies

Please use a combination of the following technologies and feel free to mix/match them in whatever is most comfortable for you. 
Any unlisted technologies can be used in addition to the ones listed but must be open-source.

Must use **TypeScript** with any solution chosen.

- **Web Framework**: React, Next.js, or Angular
- **UI Library**: Bootstrap or MaterialUI
- **Testing**: Jest, Mocha, or Jasmine
- **Event Based Observables**: RxJS or React Hooks (if applicable)

## Requirements 

Please follow the below requirements at a minimum. Any additional add-on functionality is not needed, but feel free to demonstrate other skills you feel are relevant.

### 1. User Authentication

Create a series of pages/routes for authenticating the user, resetting a password, and updating user information. These pages do not have to be completely functional and you can stub out the calls to an API service. Use any authentication technology.

> Bonus: If capable and you have the time, build a simple express or FastAPI authentication back-end if you would like to demonstrate any back-end development skills.

### 2. API Integration

Demonstrate connecting to two different endpoints for receiving data:
- Any RESTful API from Seismic Portal (choose at least one)
- The Real-Time earthquake notification WebSocket: https://www.seismicportal.eu/realtime.html

### 3. User Interface

Include the following pages at a minimum with some form of navigation:
- Dashboard to display data from Seismic Portal. It should include a couple of charts, graphs, and a paginated table.
- User Management or Admin Settings with a simple form somewhere.

Use any open-source libraries and demonstrate building custom components in the chosen web framework. Ensure that your layouts respond to screen resizing and are compatible with all modern web-browsers.

### 4. Code Quality

Your project should follow basic style guidelines and use Object-Oriented principles that make sense for the chosen framework. Write clean, maintainable, and well-documented code. 

### 5. Unit Testing

Setup a testing suite for your application using one of the technologies above and demonstrate code-coverage. 

> Bonus: Automate the testing using GitHub actions.

### 6. Source Control

Changes should be logically combined into appropriate commits and major features developed on subbranches. Use any git strategy but demonstrate keeping a clean commit history.

## Deliverables

- GitHub repository with your project.
- Live demonstration during the interview.
