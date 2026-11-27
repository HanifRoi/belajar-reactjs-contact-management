import { useEffectOnce, useLocalStorage } from "react-use"
import { userLogout } from "../../lib/api/UserApi";
import { alertError } from "../../lib/Alert";
import { useNavigate } from "react-router";
import { useRef } from "react";

export default function UserLogout(){
    const [token, setToken] =  useLocalStorage("token", "");
    const navigate = useNavigate();
    const isProcessed = useRef(false); 

    async function  handleLogout() {
        if(!token){
            navigate({
                pathname:"/login"
            });
            return;
        }

        try{
            await userLogout(token); //kirim request ke API
        } catch(error){
            await alertError(error.message || "Gagal Logout");
        } finally {
            //FINALY(apapun hasilnya,sukses atau gagal),
            //akan tetap hapus token dan pindah halaman
            setToken("");
            navigate({
                pathname: "/login"
            });
        }
    }
    useEffectOnce(() => {
        //Cegah eksekusi ganda di strictmode
        if(isProcessed.current) return;
        isProcessed.current = true;

        handleLogout()
        .then(() => console.log("User logout successfully"));
    })
    return (
        <>
        </>
    )
}