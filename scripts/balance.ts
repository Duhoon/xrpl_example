import { Wallet, Client, Payment, convertStringToHex } from 'xrpl';
import * as dotenv from 'dotenv';
dotenv.config();

(async ()=>{
    const wallet = Wallet.fromSecret(process.env.XRPL_PK!);
    const client = new Client(process.env.XRPL_RPC_URL!);
    await client.connect();

    console.log(`My Balance: ${await client.getXrpBalance(wallet.address)}`);
})()