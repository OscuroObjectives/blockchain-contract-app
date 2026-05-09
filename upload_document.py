from docx import Document
from web3 import Web3
from dotenv import load_dotenv
import os

# Load .env variables
load_dotenv()

RPC_URL = os.getenv("RPC_URL")
PRIVATE_KEY = os.getenv("PRIVATE_KEY")
WALLET_ADDRESS = os.getenv("WALLET_ADDRESS")
CONTRACT_ADDRESS = os.getenv("CONTRACT_ADDRESS")

# Connect to Sepolia
w3 = Web3(Web3.HTTPProvider(RPC_URL))

# Contract ABI
abi = [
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
    }
]

# Connect to contract
contract = w3.eth.contract(
    address=Web3.to_checksum_address(CONTRACT_ADDRESS),
    abi=abi
)

# Open Word document
doc = Document("Test Contract.docx")

# Extract text
text = "\n".join([para.text for para in doc.paragraphs])

print("DOCUMENT TEXT:")
print(text)

# Build transaction
nonce = w3.eth.get_transaction_count(WALLET_ADDRESS)

tx = contract.functions.uploadText(text).build_transaction({
    "from": WALLET_ADDRESS,
    "nonce": nonce,
    "gas": 3000000,
    "gasPrice": w3.to_wei("20", "gwei")
})

# Sign transaction
signed_tx = w3.eth.account.sign_transaction(tx, PRIVATE_KEY)

# Send transaction
tx_hash = w3.eth.send_raw_transaction(signed_tx.raw_transaction)

print("\nUploaded Successfully!")
print("Transaction Hash:")
print(tx_hash.hex())