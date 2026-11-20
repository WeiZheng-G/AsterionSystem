# Table of Contents

1. Introduction
2. Assumed Requirements
<br>2.1. Buniness Objectives
<br>2.2. User List
<br>2.3. System Requirements (Functionality requirements)
<br>2.4. Non-functionality requirements

3. Use Case Model
<br>3.1. Use Case
<br>3.2. Use Case Descriptions

4. Business Concept Model

5. Business Process Model
<br>5.1. Login
<br>5.2. Sign-up
<br>5.3. Resource Management
<br>5.4. Assignment Management
<br>5.5. Record Management
<br>5.4. Project Management

6. Type Model
<br>6.1. Type Model diagram
<br>6.2. Audit table

7. Component Specifications
<br>7.1. Business Rules
<br>7.2. System Interfaces

8. Component Architecture
<br>8.1. Component Architecture Diagram
<br>8.2. Interaction Diagram

9. Appendix: Case Study

<div style="page-break-after: always;"></div>

# 1. Introduction
This report has analysed a fictional project 'Asterion Nexus' (see Appendix), identifying and deriving requirements from the case study. Base on these assumed requirements, this report proposes to guide the development of an executable and component-based software system that covers most of requirements. This report includes assumed requirments and UML diagrams of system components design.

This report will be used as guide documentation for further software implementation.

# 2. Assumed Requirements

## 2.1. Buniness Objectives
New platform 'Nexus' is aimming to connect project knowledge, specialist expertise and field activities. Also it should integrates exist Asterion services and solves existing workflow defects.

## 2.2. User List
|Category|Sub-category|Description|
|--------|------------|-----------|
|Asterion Employee|Officer|Internal employee who accesses corporate resources|
|Asterion Employee|Administor|Manager, supervisor responsible for administration|
|Asterion Employee|Specialist&Engineer|Employee who provides specialist expertise or performs engineering activities|
|Asterion Partner|Partner Engineer|External engineer who participates in collaborative projects|
|Client|Client|Users who use this platform|

## 2.3. System Requirements (Functionality requirements)
|ID|Title|Requirement|Description|
|--|-----|-----------|-----------|
|SR01|User Management|User authentication|Manage users info & privilege, authorisation|
|SR02|Resource Management|Resource Access|Manage resource acccesibility(Download,update,view) and history, according to user permission|
|SR03|Assignment Management|Assignment system|Manage assign available specialists and history|
|SR04|Record Management|Records system|Record inspection record information|
|SR05|Project system|Project system|Manage projects and members|
|SR06|Data Storage|Database|Use database to store data from systems separately|
|SR07|Compatibility|Online & Offline|Some features should usable even offline|
|SR08|Compatibility|Mobile & Desktop browser|Support access through desktop and mobile web browsers|
|SR09|Physical storage|StorageSpace|Store and retrieve physical file|


## 2.4. Non-functionality requirements
No explicit non-functionality requirements required from case study. However, the following requirements can be derived from system requirements of case study.
|ID|Title|Requirement|Description|
|--|-----|-----------|-----------|
|NFR01|Availability|Offline availability|Some functions should remain available during offline|
|NFR02|Usability|Cross-platform Usability|User interface should remain usable on desktop and mobile browsers|

# 3. Use Case Model

## 3.1. Use Case
In accordance with the above requirements, here is an user case diagram that inlcudes every involved users (see 2.2. User List) and main systems operations required.

![image](../png/UseCases.png)

## 3.2. Use Case Descriptions
Below is detailed descriptions table for each included user cases (see 3.1. Use Case).

|Name|Initiator|Goal|Main success scenario|Extensions|
|----|---------|----|---------------------|----------|
|Login|All users|Use ID/Password to login into service|1. User login request<br>2. ID/Password validation via database<br>3. Login successful/failed by database response|-|
|Manage User Accounts|Administrator|Use authorised ID/Password to manage user account|1. login access request<br>2. ID/Password validation via database<br>3. Login successful/failed by databse response<br>4.View/modify user account information request to databse<br>5. database responses data or save modified data |-|
|Sign-up|All users|Save valid user account info into database|1. Enter account info and request<br>2. Validation check <br>3. Sign-up successful or failed by databse response|-|
|View/Download Resource|All users|View/Download resource from databse and storage space|1. View/download request<br>2. Retrieve resource storage location from database<br>3. Copy resource from location into temporary space<br>4. View/download file from temporary space|-|
|Update Resource|All users|Update resource info in databse and storage space|1. Update request<br>2. Retrieve resource storage location from database<br>3. Copy new resource into temporary space<br>4. Wait review|-|
|Review Resource|Administrator|Update resource info in databse and storage space|1. Review request<br>2. Retrieve resource storage location from database<br>3. Review pass/reject<br>4. Move new resource from temporary space into product space or delete(review reject)|-|
|Manage Resource Versions|Administrator|Manage resources|1. Manage request<br>2. Retrieve resource storage location from database<br>3. View/Delete resources request<br>4. Resources are viewed/deleted from databse and storage space|-|
|Assign Specialist|Officer, Administrator, Client|Successful assign engineers|1. Availability check request<br>2. Assign request<br>3. Assign confirmation|-|
|Management Availability|Administrator|Manage engineer information|1. Manage request<br>2. View/update engineer information|-|
|View Assignment|All users|View existing assignment|1. View request<br>2. View existing assignment information from database response|-|
|Create Inspection Record|Administrator, Engineer|Create record ticket into database|1. Create request<br>2. Enter record information<br>3. Save record into databse|-|
|Update Inspection Record|Administrator, Engineer|Update existing record ticket from database|1. Enter record id and update request<br>2. Enter update information<br>3. Save record into databse|-|
|View Records|All users|View existing record ticket from database|1. Enter record id and view request<br>2. View record from databse|-|
|Create Project|Officer, Administrator, Engineer|Create project into database|1. Create request<br>2. Enter project information<br>3. Save project into databse|-|
|Manage Project Members|Officer, Administrator, Engineer|Update existing project members|1. Enter project id and update request<br>2. Enter member information<br>3. Save project into databse|-|
|View Project|All users except client|View existing project from database|1. Enter project id and view request<br>2. View project information from databse|-|
|Database operation|Above request events|Receive request/Retrieve data/Response|1. Receive user/resource/assignment/record/project information query<br>2. Retrieve/Store data<br>3. response successful flag|2. Data not exist or store failed, response failed flag|
|Storage space operation|Above request events|Receive request/Retrieve file/Response|1. Receive events request<br>2. Retrieve/Store resources and move/copy files into proper location<br>3. response successful flag|2. file not exist or store failed, response failed flag|

# 4. Business Concept Model

Below is business concept model that inlcudes business terms used in system.

![image](../png/BusinessConceptModel.png)

# 5. Business Process Model

Below is business process model of each main bussiness services in this system.

## 5.1. Login
![image](../png/Login.png)

## 5.2. Sign-up
![image](../png/signup.png)

## 5.3. Resource Management
![image](../png/resourceManagement.png)

## 5.4. Assignment Management
![image](../png/AssignManagement.png)

## 5.5. Record Management
![image](../png/RecordManagement.png)

## 5.6. Project Management
![image](../png/ProjectManagement.png)

# 6. Type Model

Below is type model of each elements from bussiness concept model, and an audit table showing refactoring from the business concept model is provided.

## 6.1. Type Model diagram

![image](../png/TypeModel.png)

## 6.2. Audit table
|Origin concept|Type Model element|Refactoring action|Explanation|
|--------------|------------------|------------------|-----------|
|Officer<br>Administrator<br>Engineer<br>Partner<br>Client|User<br>AccountType|Refined|Refined into an individual using this system|
|Account|Account<br>ID<br>Password|Retained/Extracted|Extract into separate detailed type|
|resource|resource<br>resourceType|Retained/Extracted|Extract into separate detailed type|
|Assignment|AssignTicket|Refined|Refined into more detailed type using User type|
|Inspection|-|Discarded|Not neccessary in system|
|Record|Record|Retained/Refined|Retained and refined into detailed type using AssignTicket type|
|Project|Project|Retained/Refined|Retained and refined into detailed type|

# 7. Component Specifications

## 7.1. Business Rules
This table is showing assumed business rules from case study, each system requirements should apply and reflect these constraints as below.

|ID|Title|Constraints|Corresponding System Requirements|
|--|-----|-----------|-----------------------------|
|CT01|Version Control|Resource should contain its name & modify date & accessibility status & privilage of user|SR02|
|CT02|Version Control|Approved resource should not be rollback|SR02|
|CT03|Version Control|Resource should be accessed differently by different users. For officer & Manager:latest version; engineers:different approved variants|SR02|
|CT04|Resource Update|Author of resource should updates their publication without exact authentication. Other people's update should be reviewed and approved by administor|SR01,SR02|
|CT05|Resource Integration|Resouce should be tested once before update (testing status -> latest)|SR02|
|CT06|Parallel develop|Resouce could be modified by multiple members at same time but only one verision could be approved by administor reviewers|SR02|
|CT07|Assignment prioritize|Assignment system should has prioritize mechanism. Specialist’s suitability depends on experience, current certification, client acceptance and availability|SR03|
|CT08|Assignment constraint|Remote work and shifts should be considered while assigning|SR03|
|CT09|Urgent assignment|Urgent assignment could assign existing booking|SR03|
|CT10|Project management|Client can upload stricted docs into users' space (e.g. read only), meanwhile, employees&client can use share space.|SR02,SR09|
|CT11|Download|Resource can be download to local and view in offline.|SR02,SR07|
|CT12|Record storage|Store human resources records employment status, the project system records membership, and clients maintain separate lists of authorised personnel.|SR06|
|CT13|Overall constraints|It has not agreed which source should prevail when records conflict, when ongoing work should be interrupted, or how much historical information different participants should retain.|-|

## 7.2. System Interfaces
Below is a diagram of system Interfaces of each main service components.

![image](../png/SystemInterfaces.png)

# 8. Component Architecture

## 8.1. Component Architecture Diagram
Below is component diagram including main services and also React UI that used for receive user input and use Nexus system. This diagram shows dependencies of each components.

![image](../png/ComponentArchitecture.png)

## 8.2. Interaction Diagram

Below is an interaction diagram that shows interaction between components.

![image](../png/Interaction.png)


<div style="page-break-after: always;"></div>

## 9. Appendix: Case Study

![PDF Page1](../png/caseStudy1.png)
![PDF Page2](../png/caseStudy2.png)

