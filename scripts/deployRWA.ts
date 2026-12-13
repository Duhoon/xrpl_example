import { ContractFactory, JsonRpcProvider, Wallet, Contract } from "ethers";
import NFT_ABI from '../artifacts/contracts/NonFungibleToken.sol/NonFungibleToken.json';
import * as dotenv from 'dotenv';
dotenv.config();
// const RPC_URL = "https://rpc.xrplevm.org";
const RPC_URL = "https://rpc.testnet.xrplevm.org";


/** 
 *  @typedef {{name: string, symbol: string}} Metadata
 */

type Metadata = {name: string, symbol: string}

/**
 * @param {string} to
 * @param {Metadata} metadata
 * @returns {{address: string, result: boolean}}
 */
export async function deployRWA(to: string, metadata: Metadata){
    const client = new JsonRpcProvider(RPC_URL);
    const wallet = new Wallet(process.env.EVM_PK!, client);
    console.log(`Balance: ${await client.getBalance(wallet.address)}`);

    const RWAFactory = new ContractFactory(NFT_ABI.abi, NFT_ABI.bytecode, wallet);

    try {
        const contract = await RWAFactory.deploy(metadata.name, metadata.symbol, to);
        const contractInst = new Contract(await contract.getAddress(), NFT_ABI.abi, wallet);
        // const contractInst = new Contract("0x2b361C7f228B726c32edAA40F946116c4bf7D2fD", NFT_ABI.abi, wallet);

        // const result = await contractInst.mint(to, 0);
        const result = {
            address: await contractInst.getAddress(),
            result: true,
        }

        console.log(result);

        return result;
    } catch(err) {
        console.log(err);

        throw(err)
    }
}

deployRWA('0x70997970C51812dc3A010C7d01b50e0d17dc79C8', {name: "TEST TEST TEST", symbol: "TXT"});