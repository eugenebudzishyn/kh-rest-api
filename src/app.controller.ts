import { Controller, Get, Put, Delete, Post, Param, Body } from '@nestjs/common';
import { AppService } from './app.service';
import { v4 as uuidv4 } from 'uuid';
import { z } from 'zod';

const userSchema = z.object({
  id: z.string(), // uuid v4
  login: z.string(),
  password: z.string(),
  role: z.literal(["admin", "editor", "viewer"]),
  createdAt: z.number(),// timestamp of creation
  updatedAt: z.number()
});

const articleSchema = z.object({
  id: z.string(), // uuid v4
  title: z.string(),
  content: z.string(),
  status: z.literal(['draft' , 'published' , 'archived']),
  authorId: z.literal([z.string , null]), // refers to User
  categoryId: z.literal([z.string , null]),// refers to Category
  tags: z.array, // array of tag names
  createdAt: z.number(), // timestamp of creation
  updatedAt: z.number()// timestamp of last update
});

const categorySchema = z.object({
  id: z.string(), // uuid v4
  name: z.string(),
  description: z.string()
});

const commentSchema = z.object({
  id: z.string(), // uuid v4
  content: z.string(),
  articleId: z.string(), // refers to Article
  authorId: z.string(), // refers to User
  createdAt: z.number() // timestamp of creation
});

const createUserSchema = userSchema.omit({id: true, createdAt: true, updatedAt: true});
type User = z.infer<typeof userSchema>;
type CreateUser = z.infer<typeof createUserSchema>;
const userArray: User[] = [];

const createArticleSchema = articleSchema.omit({id: true, createdAt: true, updatedAt: true});
type Article = z.infer<typeof articleSchema>;
type createArticle = z.infer<typeof createArticleSchema>;
const articleArray: Article[] = [];

const createCategorySchema = categorySchema.omit({id: true});
type Category = z.infer<typeof categorySchema>;
type createCategory = z.infer<typeof createCategorySchema>;
const categoryArray: Category[] = [];

const createCommentSchema = commentSchema.omit({id: true, createdAt: true});
type Comment = z.infer<typeof commentSchema>;
type createComment = z.infer<typeof createCommentSchema>;
const commentArray: Comment[] = [];

@Controller("user")
export class UserController {
  constructor(private readonly appService: AppService) {}

  @Get()
  getAllUsers() {
    return userArray;
  }

  @Get(":id")
  getUserById(@Param("id") id: string){
    for (let user of userArray){
      if (user.id == id){
        return user;
      }
    }
  }

  @Post()
  createUser(@Body() userParams: CreateUser){
    createUserSchema.parse(userParams);

    let newUser: User = {id: uuidv4(), login: userParams.login, password: userParams.password, role: userParams.role, createdAt: Date.now(), updatedAt: Date.now()};
    
    userArray.push(newUser);

    return newUser;
  }

  @Put(":id")
  changeUser(@Param("id") id: string, @Body() userChanges: User){
    createUserSchema.parse(userChanges);

    let indexToBeChanged = 0;

    for(let i = 0; i < userArray.length; i++){
      if (userArray[i].id == id){
        indexToBeChanged = i
        break
      }
    }
    let changedUser: User = {id: id, login: userChanges.login, password: userChanges.password, role: userChanges.role, createdAt: userChanges.createdAt, updatedAt: Date.now()};

    userArray[indexToBeChanged] = changedUser;

    return changedUser
  }
  

  @Delete(":id")
  deleteUser(@Param("id") id :string){
    for (let i = 0; i < userArray.length; i++){
      if (userArray[i]["id"] == id){
        userArray.splice(i, 1);
      }
    }
  }
}

@Controller("article")
export class articleController {
  @Get()
  getAllArticles(){
    return articleArray;
  }

  @Get(":id")
  getArticleById(@Param("id") id :string){
    for (let art of articleArray){
      if (art.id == id){
        return art;
      }
    }
  }

  @Post()
  createArticle(@Body() articleParams: createArticle){
    createArticleSchema.parse(articleParams);

    let newArticle: Article = {id: uuidv4(), title: articleParams.title, content: articleParams.content, status: articleParams.status, authorId: articleParams.authorId, categoryId: articleParams.categoryId, tags: articleParams.tags, createdAt: Date.now(), updatedAt: Date.now()};

    articleArray.push(newArticle);

    return newArticle
  }

  @Put(":id")
  updateArticle(@Param("id") id :string, @Body() articleChanges: Article){
    createArticleSchema.parse(articleChanges);

    let articleToBeChanged = {};

    let indexToBeChanged = 0;
    for (let i = 0; i < articleArray.length; i++){
      if (articleArray[i].id == id){
        indexToBeChanged = i;
        articleToBeChanged = articleArray[i];
        break
      }
    }

    let changedUser: Article = {id: id, title: articleChanges.title, content: articleChanges.content, status: articleChanges.status, authorId: articleChanges.authorId, categoryId: articleChanges.categoryId, tags: articleChanges.tags, createdAt: articleChanges.createdAt, updatedAt: Date.now()}
    
    articleArray[indexToBeChanged] = changedUser;
  }

  @Delete(":id")
  deleteArticle(@Param("id") id :string){
    for (let i = 0; i < articleArray.length; i++){
      if (articleArray[i]["id"] == id){
        articleArray.splice(i, 1);
      }
    }
  }
}

@Controller("category")
export class categoryController {
  @Get()
  getAllCategories(){
    return categoryArray
  }

  @Get(":id")
  getCategoryById(@Param("id") id :string){
    for (let category of categoryArray){
      if (category["id"] == id){
        return category;
      }
    }
  }

  @Post()
  createCategory(@Body() categoryParams: createCategory){
    createCategorySchema.parse(categoryParams);

    let newCategory: Category = {id: uuidv4(), name: categoryParams.name, description: categoryParams.description};

    categoryArray.push(newCategory);

    return newCategory
  }

  @Put(":id")
  updateCategory(@Param("id") id :string, @Body() categoryChanges: Category){
    createCategorySchema.parse(categoryChanges);

    let indexToBeChanged = undefined;

    for (let i = 0; i < categoryArray.length; i++){
      if (categoryArray[i].id == id){
        indexToBeChanged = i;
      }
    }

    let changedCategory: Category = {id: id, name: categoryChanges.name, description: categoryChanges.description};

    categoryArray[indexToBeChanged] = changedCategory;
  }

  @Delete(":id")
  deleteCategory(@Param("id") id :string){
    for (let i = 0; i < categoryArray.length; i++){
      if (categoryArray[i]["id"] == id){
        categoryArray.splice(i, 1);
      }
    }
  }
}

@Controller("comment")
export class commentController {
  @Get(":id")
  getCommentById(@Param("id") id :string){
    for (let i = 0; i< commentArray.length; i++){
      if (commentArray[i].id == id){
        return commentArray[i];
      }
    }
  }

  @Post()
  createComment(@Body() commentParams: createComment){
    createCommentSchema.parse(commentParams);

    let newComment: Comment = {id: uuidv4(), content: commentParams.content, articleId: commentParams.articleId, authorId: commentParams.authorId, createdAt: Date.now()};

    commentArray.push(newComment);

    return newComment;
  }

  @Delete(":id")
  deleteComment(@Param("id") id :string){
    for(let i = 0; i < commentArray.length; i++){
      if (id == commentArray[i].id){
        commentArray.splice(i, 1);
      }
    }
  }
}