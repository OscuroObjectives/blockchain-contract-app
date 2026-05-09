const contractAddress = "0x3DADD7619D84aea35d5eF707A9949bCb13F282Db";

const abi = [
    {
        "inputs": [],
        "name": "signContract",
        "outputs": [],
        "stateMutability": "nonpayable",
        "type": "function"
    },
    {
        "inputs": [
            {
                "internalType": "string",
                "name": "_text",
                "type": "string"
            }
        ],
        "name": "uploadText",
        "outputs": [],
        "stateMutability": "nonpayable",
        "type": "function"
    },
    {
        "inputs": [
            {
                "internalType": "address",
                "name": "user",
                "type": "address"
            }
        ],
        "name": "checkSignature",
        "outputs": [
            {
                "internalType": "bool",
                "name": "",
                "type": "bool"
            }
        ],
        "stateMutability": "view",
        "type": "function"
    },
    {
        "inputs": [],
        "name": "documentText",
        "outputs": [
            {
                "internalType": "string",
                "name": "",
                "type": "string"
            }
        ],
        "stateMutability": "view",
        "type": "function"
    },
    {
        "inputs": [],
        "name": "getText",
        "outputs": [
            {
                "internalType": "string",
                "name": "",
                "type": "string"
            }
        ],
        "stateMutability": "view",
        "type": "function"
    },
    {
        "inputs": [
            {
                "internalType": "address",
                "name": "",
                "type": "address"
            }
        ],
        "name": "signed",
        "outputs": [
            {
                "internalType": "bool",
                "name": "",
                "type": "bool"
            }
        ],
        "stateMutability": "view",
        "type": "function"
    }
];

let provider;
let signer;
let contract;

async function connectWallet() {
    try {
        if (!window.ethereum) {
            alert("Please install MetaMask");
            return;
        }

        await window.ethereum.request({
            method: "eth_requestAccounts"
        });

        provider = new ethers.providers.Web3Provider(window.ethereum);

        signer = provider.getSigner();

        contract = new ethers.Contract(
            contractAddress,
            abi,
            signer
        );

        alert("Wallet Connected");

        loadContractText();

    } catch (error) {
        console.error("CONNECT ERROR:", error);
    }
}

async function loadContractText() {
    try {

        if (!contract) {
            document.getElementById("contractText").innerText =
                "Contract not connected";
            return;
        }

        const text = await contract.documentText();

        document.getElementById("contractText").innerText = text;

    } catch (error) {

        console.error("LOAD ERROR:", error);

        document.getElementById("contractText").innerText =
            "Failed to load contract text";
    }
}

async function signContract() {
    try {

        if (!contract) {
            alert("Connect MetaMask first");
            return;
        }

        const tx = await contract.signContract();

        await tx.wait();

        alert("Contract Signed!");

    } catch (error) {

        console.error("SIGN ERROR:", error);

        alert("Signing failed");
    }
}

async function verifySignature() {
    try {

        if (!contract) {
            alert("Connect MetaMask first");
            return;
        }

        const address = document.getElementById("walletInput").value;

        const signed = await contract.checkSignature(address);

        if (signed) {
            alert("Wallet HAS signed");
        } else {
            alert("Wallet has NOT signed");
        }

    } catch (error) {

        console.error("VERIFY ERROR:", error);

        alert("Verification failed");
    }
}

document
    .getElementById("connectButton")
    .addEventListener("click", connectWallet);

document
    .getElementById("signButton")
    .addEventListener("click", signContract);

document
    .getElementById("verifyButton")
    .addEventListener("click", verifySignature);