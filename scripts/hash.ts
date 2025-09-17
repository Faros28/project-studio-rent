import bcrypt from 'bcryptjs';

async function main() {
  const hash = await bcrypt.hash("123456", 12);
  console.log("Hash:", hash);
}

main();
