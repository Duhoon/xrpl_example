import { Wallet, Client, Payment } from 'xrpl';
import * as dotenv from 'dotenv';
dotenv.config();

(async ()=>{
    const wallet = Wallet.fromSecret(process.env.XRPL_PK!);
    const client = new Client(process.env.XRPL_RPC_URL!);
    await client.connect();

    console.log(`My Balance: ${await client.getXrpBalance(wallet.address)}`);

    // Create the payment transaction object

    const payment: Payment = {
        TransactionType: "Payment",
        Account: wallet.address, // Sender's address
        Amount: "30000000", // 30 XRP in drops
        // Destination: "rGAbJZEzU6WaYv5y1LfyN7LBBcQJ3TxsKC", // dev
        Destination: "rsCPY4vwEiGogSraV9FeRZXca6gUBWZkhg", // test
        Memos: [
        {
            Memo: {
            // hex(destination_address)
            MemoType: Buffer.from("destination_address")
                .toString("hex")
                .toUpperCase(),
            // Destination contract address (hexadecimal, without 0x prefix, and toUpperCase)
            MemoData: "c25f70bcd5cE5B3b48aC16e3b87a6A9c1d55C4CF".toUpperCase(),
            },
        },
        {
            Memo: {
            // hex(destination_chain)
            MemoType: Buffer.from("destination_chain")
                .toString("hex")
                .toUpperCase(),
            // The destination chain ID on the Axelar network (hexadecimal)
            // for Devnet
            // MemoData: Buffer.from("xrpl-evm-devnet").toString("hex").toUpperCase(),
            // for Testnet
            MemoData: Buffer.from("xrpl-evm-test-1").toString("hex").toUpperCase(),
            },
        },
        ],
    };
  
    // Autofill transaction
    const transaction = await client.autofill(payment);
    
    // Sign transaction
    const signedTransaction = wallet.sign(transaction).tx_blob;
    
    // Submit transaction
    const result = await client.submit(signedTransaction);

    console.log(result);
})();
