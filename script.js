
const NUMERO_WHATSAPP = "22372528431";
function inscription(nomFormation){
    const message = `Bonjour, je souhaite m'inscrire à la : ${nomFormation}. Pouvez-vous me donnerplus d'information?`;
    const url = `https://wa.me/${NUMERO_WHATSAPP}?text=${encodeURIComponent(message)}`;
    window.open(url, '_blanck');


}

function contactWhatsApp(){
    const message = "Bonjour, j'ai une question concernant vos formation IA.";
    const url = `https://wa.me/${NUMERO_WHATSAPP}?text=${encodeURIComponent(message)}`;
    window.open(url, '_blank');
}