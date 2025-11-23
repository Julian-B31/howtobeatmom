CREATE DATABSE Projet;
CREATE TABLE Roles (
    Id_Roles INT PRIMARY KEY AUTO_INCREMENT,
    role VARCHAR(50) NOT NULL
);


CREATE TABLE Users (
    Id_Users INT PRIMARY KEY AUTO_INCREMENT,
    pseudo VARCHAR(50) NOT NULL,
    email VARCHAR(100) NOT NULL UNIQUE,
    avatar VARCHAR(255),
    mdp VARCHAR(255),
    Id_Roles INT,
    FOREIGN KEY (Id_Roles) REFERENCES Roles(Id_Roles)
);


CREATE TABLE Messages (
    Id_Messages INT PRIMARY KEY AUTO_INCREMENT,
    date DATETIME DEFAULT CURRENT_TIMESTAMP,
    message TEXT NOT NULL
);

ALTER TABLE Messages
ADD COLUMN Id_Expediteur INT,
ADD COLUMN Id_Destinataire INT,
ADD FOREIGN KEY (Id_Expediteur) REFERENCES Users(Id_Users),
ADD FOREIGN KEY (Id_Destinataire) REFERENCES Users(Id_Users);

CREATE TABLE Commentaires (
    Id_Commentaires INT PRIMARY KEY AUTO_INCREMENT,
    message TEXT NOT NULL,
    datePublication DATETIME DEFAULT CURRENT_TIMESTAMP,
    Id_Users INT NOT NULL,
    FOREIGN KEY (Id_Users) REFERENCES Users(Id_Users)
);