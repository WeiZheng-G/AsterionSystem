# Mobile Web Component Development (CourseWork2)

# Table of Contents

1. Resources
2. Introduction
3. System Architecture
4. Type Model Implementation
<br>4.1. User Management
<br>4.2. DashBoard
<br>4.3. Resource Management
<br>4.4. RenderRouter
<br>4.5. HTTP router(just one sample)
<br>4.6. Database operation(just one sample)
<br>4.7. File Storage/Retrieve

5. Deployment
<br>5.1. Script for Linux or MacOS:
<br>5.2. For Windows

6. Conclusion

<div style="page-break-after: always;"></div>

# 1. Resources

- Github: [https://github.com/WeiZheng-G/AsterionSystem](https://github.com/WeiZheng-G/AsterionSystem)

    - backend/demo: backend code

    - frontend/my-app: frontend code

    - doc, png, puml, video: design docs

# 2. Introduction

This system is a broswer-based resources management application. To run this app, please make sure the following softwares are already installed in your running environment:
1. Java JDK25
2. SprintBoot & Maven
3. Node.js & React(Vite) & npm
4. PostgreSQL
5. A modern web browser

# 3. System Architecture

System architectrue is implemented as following:

![image](../png/SystemArchitecture.png)

Frontend: Using React and TypeScript+HTML+CSS to implement UI running on browser.

Backend: Using SpringBoot and REST API to handle HTTP request/JSON from frontend and run JAVA business logic to operate data via PostgreSQL databse.

# 4. Type Model Implementation

## 4.1. User Management

This component is responsible for user login/signup.

The follwing is sequences of operation/data flow:

![image](../png/DataFlow_UserManagement.png)

1. User enters ID/Password in Login/SignUp page, click Login/SignUp button.
2. Send login information as JSON into SpringBoot by HTTP.
3. Parse HTTP/JSON, run service and choose appropriate SQL by operations.
4. Use SQL to retrieve/save data via database.
5. Return sql result to SpringBoot.
6. Return data as JSON back to React.
7. Base on result, redirect into another component(Dashboard).

UI image:

- Login

![image](../png/Login_UserManagement.png)

[Download and play demonstration video](https://github.com/WeiZheng-G/AsterionSystem/tree/main/video/Login.mp4)

## 4.2. DashBoard

Include sidebar to list and implement navigation of child components, render each component in body part.

Clicked component will be rendered at right blank body part. 

UI image:


- Click [Resource]

![image](../png/DashBoard.png)


[Download and play demonstration video](https://github.com/WeiZheng-G/AsterionSystem/tree/main/video/ResourceManagement.mp4)


## 4.3. Resource Management

This component could upload a file and save it in specific storage space and also record its information(including storage path) in database.
User could list the objects what they uploaded and download them.

File is saved in backend/demo/uploads and its location information will be saved in daatbase.

[Download and play demonstration video](https://github.com/WeiZheng-G/AsterionSystem/tree/main/video/deployment.mp4)

// Component Assignment, Record, Project  cannot upload a file but a record.

## 4.4. RenderRouter

Use React router feature to handle compnent(page) redirect routing.

![image](../png/AppRouter.png)

## 4.5. HTTP router(just one sample)
- React

![image](../png/react_httprouter.png)

- SpringBoot/REST API

![image](../png/springboot_httprouter.png)

## 4.6. Database operation(just one sample)

Database operation sequence is as following:

Receive request from HTTProuter -> Start Service -> Call repository(run SQL via SqlFileLoader)

- Service

![image](../png/service.png)

- Repository

![image](../png/repository.png)

- DTO/SQL

![image](../png/DTO.png)

![image](../png/SQL.png)

## 4.7. File Storage/Retrieve

- Save file that passed by frontend into specific folder and record location information into database
![image](../png/filestorage.png)

- Retrieve file location from database and copy that file back to frontend
![image](../png/fileretrieve.png)

# 5. Deployment

This application could run any plaform(Linux, Windows, MacOS) if you have satisfied the requirement above (See 2. Introduction).

Once you installed all frameworks above, you can run script below to initalise and run application.

## 5.1. Script for Linux or MacOS:

- Clone application to local folder

```
git clone https://github.com/WeiZheng-G/AsterionSystem.git
cd AsterionSystem
ls -l
```

- Initialization (Check dependencies and setup Postgres)

```
../init.sh
```

- Boot react and springboot

```
../run.sh
```
- Open a browser and enter:
```
http://localhost:5173
```

- Demonstration

[Watch deployment demonstration](./video/deployment.mp4)


## 5.2. For Windows

Since I'm not using windows and it's just a coursework, I didn't prepare automated script for windows user.
if you want to use this application in windows, please setup Postgres manually

Make sure you have set Postgres user(and save it as enviroment variable below) and specific database. Or you can change these values.

![image](../png/postgres.png)

Once you setup, move to backend/demo and frontend/my-app run boot command manually:
```
npm run dev //React
mvnw spring-boot:run //SpringBoot
```

# 6. Conclusion

This coursework has experienced from business analysis, design to implementation and deployment. It also provides a principal and implementation about frontend UI, backend logic, data consistency and communication between components. And it gives a slight overview about modern application architecture and principal of modularization.