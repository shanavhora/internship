let user = {
  username: "rahil_dev",
  followers: 220,
  verified: true
};

for (let key in user) {
  console.log(key + ":", user[key]);
}