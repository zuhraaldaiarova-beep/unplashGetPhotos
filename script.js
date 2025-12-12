// let input=document.getElementById("input")
// let button=document.getElementById("btn")

// const  getInfo=async()=>{
//     let responce= await fetch(`https://api.unsplash.com/search/photos?query=laptop&client_id=KfpqKSLF1wwJencONCA3eHHwQge0_eE5StZNnsbJNuU`)
//     let result= await responce.json()
//      let photos=[]

  

// }

let html_inp = document.getElementById('input');
let html_btn = document.getElementById('btn');

const Datas = async () => {
  let search = html_inp.value.trim(); 

  let response = await fetch(
    `https://api.unsplash.com/search/photos?query=${search}&client_id=KfpqKSLF1wwJencONCA3eHHwQge0_eE5StZNnsbJNuU`
  );
  let result = await response.json();
  let photos = [];
  photos.push(result.results);
  console.log(photos);
  RenderPhotos(photos);
};

const RenderPhotos = (photos) => { 
  photos[0].forEach(photo => {
    let html_div = document.createElement('div');
   html_div.className="divka"
    // html_div.style.marginTop = "30px";
    // html_div.style.width = "305px";
    // html_div.style.border = "2px solid blue";
    // html_div.style.borderRadius = "10px";
    // html_div.style.marginLeft = "200px";
    // html_div.style.boxShadow = "2px 3px 2px 3px grey";
    html_div.innerHTML = `
      <div class="card" style="width: 350px;">
        <img src="${photo.urls.regular}" class="card-img-top" alt="...">
        <div class="card-body">
          <h5 class="card-title">${photo.user.name}</h5>
          <p class="card-text">${photo.alt_description || "No description"}</p>
          <a href="${photo.links.html}" target="_blank" class="btn btn-primary">View</a>
        </div>
      </div>
    `;
    document.body.append(html_div);
  });
};