import { buildModule } from "@nomicfoundation/hardhat-ignition/modules";

const datastore_uri = "https://localhost:3000"
const MultiTokenModule = buildModule("MultiToken" , (m)=>{
    const MultiToken = m.contract("MultiToken", [datastore_uri])

    return { MultiToken }
})

export default MultiTokenModule;