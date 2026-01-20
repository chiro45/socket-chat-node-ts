import { createServer, type Server as HttpServer } from "node:http";
import { authRouter } from "@routes/auth";
import { routeCategories } from "@routes/categories";
import { routeProducts } from "@routes/products";
import { routeSearch } from "@routes/search";
import { uploadRouter } from "@routes/uploads";
import { routeUser } from "@routes/users";
import cors from "cors";
import express, { type Express } from "express";
import fileUpload from "express-fileupload";
import { swaggerDocs } from "../config/swagger";
import { dbConnection } from "../datbase/config";
import {
  Server as SocketServer,
  type Server as SocketIOServer,
} from "socket.io";
import  socketController  from "src/sockets/socket.controller";

export class Server {
  protected port: string;
  app: Express;
  userRoutesPath: string;
  categoriesPath: string;
  productsPath: string;
  authPath: string;
  searchPath: string;
  uploadPath: string;
  server: HttpServer;
  public io: SocketIOServer;
  uploadCloudinaryPath: string;
  constructor() {
    this.app = express();
    this.port = process.env.PORT as string;
    this.userRoutesPath = "/api/users";
    this.authPath = "/api/auth";
    this.categoriesPath = "/api/cateogories";
    this.productsPath = "/api/products";
    this.searchPath = "/api/search";
    this.uploadPath = "/api/uploads";
    this.uploadCloudinaryPath = "/api/uploads-cloudinary";
    //conection bd
    this.connectToMongo();
    //Middlewares
    this.middlewares();
    //Rutas de aplicacion
    this.routes();
    //socketio
    this.server = createServer(this.app);
    // Luego inicializar Socket.IO con el servidor HTTP
    this.io = new SocketServer(this.server, {
      cors: {
        origin: "*", // En producción, especifica los orígenes permitidos
        methods: ["GET", "POST"],
      },
    });
    this.sockets();
    //Swagger
    this.initSwagger();
  }

  sockets() {
    this.io.on("connection", ( socket ) => socketController(socket, this.io ));
  }

  //conectar a la bd
  async connectToMongo() {
    await dbConnection();
  }
  initSwagger() {
    swaggerDocs(this.app);
  }
  middlewares() {
    this.app.use((_req, res, next) => {
      res.setHeader("Cross-Origin-Opener-Policy", "same-origin-allow-popups");
      res.setHeader("Cross-Origin-Embedder-Policy", "unsafe-none");
      next();
    });
    this.app.use(cors());
    this.app.use(express.static("public"));
    // Configuración de fileUpload debe ir ANTES de express.json()
    this.app.use(
      fileUpload({
        useTempFiles: true,
        tempFileDir: "./tmp/",
        createParentPath: true,
      }),
    );
    this.app.use(express.json());
  }
  routes() {
    this.app.use(this.authPath, authRouter);
    this.app.use(this.userRoutesPath, routeUser);
    this.app.use(this.categoriesPath, routeCategories);
    this.app.use(this.productsPath, routeProducts);
    this.app.use(this.searchPath, routeSearch);
    this.app.use(this.uploadPath, uploadRouter);
  }

  listen() {
    this.server.listen(this.port, () => {
      console.log(`app corriendo http://localhost:${this.port}`);
    });
  }
}
