

let reels = [
  {
    name: "nitish",
    likes: 1200,
    image: "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee",
    about: "Enjoying the sunset vibes 🌅✨"
  },
  {
    name: "rahul",
    likes: 950,
    image: "https://images.unsplash.com/photo-1515378791036-0648a3ef77b2",
    about: "Late night coding grind 💻🔥"
  },
  {
    name: "sneha",
    likes: 2100,
    image: "https://images.unsplash.com/photo-1501785888041-af3ef285b470",
    about: "Traveling across the mountains 🏔️❤️"
  },
  {
    name: "arjun",
    likes: 780,
    image: "https://images.unsplash.com/photo-1558611848-73f7eb4001a1",
    about: "Fitness is not a hobby, it's a lifestyle 🏋️‍♂️"
  }
];

let output = "";

reels.forEach((elem ,idx) => {
  output += `
    <div class="second">
        <img  id = "${idx}"src="${elem.image}" />
    </div>
  `;
});

document.querySelector(".first").innerHTML = output;

let storyian = document.querySelector(".storyian");
let wow = document.querySelector(".wow");

storyian.addEventListener("click", (dets) => {
 wow.style.display = "block"
 wow.style.backgroundImage = `url(${reels[dets.target.id].image})`



 setTimeout(()=>{
   wow.style.display = "none"

 },3000)
});


