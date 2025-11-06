import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

async function main() {

    // clear old data
    await prisma.order.deleteMany();
    await prisma.product.deleteMany();
    await prisma.user.deleteMany();

  // Users
  const users = await prisma.user.createMany({
    data: [
         {name: "Karin", email: "karin@example.com"}, 
         {name: "Ilham", email: "ilham@example.com"}, 
         {name: "Ayu", email: "ayu@example.com"}, 
         {name: "Mila", email: "mila@example.com"}, 
         {name: "Lisa", email: "lisa@example.com"}, 
        ],
  });

  // Products
  const products = await prisma.product.createMany({
    data: [
        { name: "Laptop", price: 2_500_000, stock: 10 },
        { name: "Mousepad", price: 300_000, stock: 10 },
        { name: "Speaker", price: 700_000, stock: 10 },
        { name: "CPU", price: 1_500_000, stock: 10 },
        { name: "Harddisk", price: 500_000, stock: 10 },
    ],
  });

  // Orders
  await prisma.order.createMany({
    data: [
        {productId: 1, userId: 1, quantity: 5},
        {productId: 3, userId: 2, quantity: 5},
        {productId: 5, userId: 3, quantity: 5},
        {productId: 2, userId: 2, quantity: 5},
    ],
  });

   // Suppliers
  await prisma.supplier.createMany({
    data: [
        {name: "PT SBI", address: "Gunung Putri", phone: "081212121221"},
        {name: "PT TRP", address: "Bekasi", phone: "0882828282"},
        {name: "PT FUJI", address: "Ciputat", phone: "0897656789"},
        {name: "PT BIRU", address: "Cibubur", phone: "08976543321"},
    ],
  });

  //Supplierstock
  await prisma.supplierStock.createMany({
    data: [
        {supplierId: 1, productId: 5, quantity: 20},
        {supplierId: 2, productId: 4, quantity: 20},
        {supplierId: 3, productId: 1, quantity: 20},
        {supplierId: 4, productId: 2, quantity: 20},
        {supplierId: 1, productId: 3, quantity: 20},
    ],
  });

  // Categories
  const categories = await prisma.category.createMany({
    data: [
    { name: "Computer" },
    { name: "Accecories" },
    { name: "Hardware" },
    ],
  });


  // Posts
  const post1 = await prisma.post.createMany({
    data: [
    {
      title: "Post tentang Computer",
      content: "Computer Samsung tidak ada",
      authorId: 1,
      categoryId: 1,
    },
    {
      title: "Post tentang Accecories",
      content: "Banyak sekali pilihannya",
      authorId: 2,
      categoryId: 2,
    },
],
  });


  // Comments
  await prisma.comment.createMany({
    data: [
    {
      content: "Waduh saya juga sedang mencari Samsung",
      postId: 1,
      authorId: 3,
    },
    {
      content: "Ada accecories untuk HP tidak ya?",
      postId: 2,
      authorId: 3,
    },
],
  });

}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
