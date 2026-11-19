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
In accordance with the above requirements, here is an user case diagram that inlcudes every involved users (see 2.2. User List) and main systems operations required.

![image](../puml/UseCases.png)

# X. Business Rules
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