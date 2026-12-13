import crypto from 'crypto';
import {Wallet} from 'ethers';

(async()=>{
    const wallet = Wallet.createRandom();
    
    console.log(`Public Address: ${wallet.address}`);
    console.log(`Pk: ${wallet.privateKey}`)
})()