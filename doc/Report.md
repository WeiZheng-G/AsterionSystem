# 1. Introduction
This report has analysed a fiction project 'Asterion Nexus' (see Appendix), assuming system requirements & non-system requirements & constraints from extracted information. Base on these assumed requirements, to develop a executable and component-based software system that covers most of requirements. This report includes assumed requirments and visual diagrams (UML) of system components design.

This report will be used as guide documentation for further software implementation.

# 2. Assumed Requirements

## 2.1. Buniness Object
New platform 'Nexus' is aimming to connect project knowledge, specialist expertise and field activities. Also it should integrates exist Asterion services and solves existing workflow defects.

## 2.2. User List
|Category|Sub-category|Description|
|--------|------------|-----------|
|Asterion Employee|Officer|
|Asterion Employee|Administor|Manager, supervisor|
|Asterion Employee|Specialist&Engineer|
|Asterion Partner|Partner Engineer|
|Client|Client|Users who use this platform

## 2.3. System Requirements
|ID|Title|Requirement|Description|
|--|-----|-----------|-----------|
|SR01|Authorization|User authorise|Manage users info & privilege|
|SR02|Resource Management|Resource Accessor|Manage resource acccesibility (Download,update,view)|
|SR03|Assistance Management|Assignment system|Assign available specialists|
|SR04|Record Management|Records system|Record corporate information|
|SR05|Compatibility|Online & Offline|Some features should usable even offline|
|SR06|Compatibility|Mobile & Desktop browser|This application should run on mobile and desktop brower|
|SR07|Version Control|Version Controllor|Manage version & history|
|SR08|Data Storage|Database|Use database to store data from systems separately|
|SR09|Project system|Project system|Manage projects and members|

## 2.4. Non-system Requirements
|ID|Title|Description|
|--|-----|-----------|
|NSR01|Reduce duplication|reduce resource duplication|
|NSR02|Fast specialist allocation|More efficient allocation|
|NSR03|Knowleage Reuse|Store and manage resource|

## 2.5 Constraints
|ID|Title|Constraints|Corresponding System Requirements|
|--|-----|-----------|-----------------------------|
|CT01|Version Control|Resource should contain its name & modify date & accessibility status & privilage of user|SR02,SR07|
|CT02|Version Control|Approved resource should not be rollback|SR02,SR07|
|CT03|Version Control|Resource should be accessed differently by different users. For officer & Manager:latest version; engineers:different approved variants|SR02,SR07|
|CT04|Resource Update|Author of resource should updates their publication without exact authorization. Other people's update should be reviewed and approved by administor|SR01,SR02,SR07|
|CT05|Resource Integration|Resouce should be tested once before update (testing status -> latest)|SR02,SR07|
|CT06|Parallel develop|Resouce could be modified by multiple members at same time but only one verision could be approved by administor reviewers|SR02,SR07|
|CT07|Assignment prioritize|Assignment system should has prioritize mechanism. Specialist’s suitability depends on experience, current certification, client acceptance and availability|SR03|
|CT08|Assignment constraint|Remote work and shifts should be considered while assigning|SR03|
|CT09|Urgent assignment|Urgent assignment could assign existing booking|SR03|
|CT10|Project|Client can upload stricted docs into users' space (e.g. read only), meanwhile, employees&client can use share space.|SR02,SR08|
|CT11|Download|Resource can be download to local and view in offline.|SR02,SR05|
|CT12|Record storage|Store human resources records employment status, the project system records membership, and clients maintain separate lists of authorised personnel.|SR08|
|CT13|Overall constraints|It has not agreed which source should prevail when records conflict, when ongoing work should be interrupted, or how much historical information different participants should retain.|-|