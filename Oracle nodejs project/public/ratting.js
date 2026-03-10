const paidinput=document.getElementById('paid');
const rateinput=document.getElementById('rate');
async function ratting()
{
    const paid = paidinput.value;
    const rate = rateinput.value;

    const response=await fetch(`/rattingpage/${paid}/${rate}`);
    location.href="/successmodify.html";
    // const data= await response.json();
    //console.log(data);

}