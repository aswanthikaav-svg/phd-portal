INSERT INTO `Users` (`id`, `name`, `email`, `password`, `role`)
VALUES
  (UUID(), 'VC User', 'vc@example.com', 'password-hash', 'Vice Chancellor'),
  (UUID(), 'Dean Research', 'dean@example.com', 'password-hash', 'Dean Research'),
  (UUID(), 'Guide One', 'guide1@example.com', 'password-hash', 'Guide');
