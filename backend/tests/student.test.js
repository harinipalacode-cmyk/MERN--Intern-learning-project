import { jest } from "@jest/globals";
import request from "supertest";
import app from "../app.js";

import {
    connectTestDB,
    clearTestDB,
    closeTestDB,
    createTestAdmin
} from "./setup.js";

jest.setTimeout(20000);

let authCookie;

beforeAll(async () => {
    await connectTestDB();
});

beforeEach(async () => {
    await clearTestDB();

    await createTestAdmin();

    // Admin login
    const loginResponse = await request(app)
        .post("/api/students/login")
        .send({
            email: "admin@test.com",
            password: "Admin@123"
        });

    expect(loginResponse.statusCode).toBe(200);

    const cookies = loginResponse.headers["set-cookie"];

    expect(cookies).toBeDefined();

    authCookie = cookies[0].split(";")[0];
});

afterAll(async () => {
    await closeTestDB();
});

describe("Student API Testing", () => {

    const newStudent = {
        name: "ria",
        email: "ria@gmail.com",
        department: "CSE",
        age: 22,
        role: "student"
    };

    test("GET students", async () => {
        const response = await request(app)
            .get("/api/students")
            .set("Cookie", authCookie);

        expect(response.statusCode).toBe(200);
    });

    test("POST student", async () => {
        const response = await request(app)
            .post("/api/students")
            .set("Cookie", authCookie)
            .send({
                ...newStudent,
                password: "password123"
            });

        expect(response.statusCode).toBe(201);
        expect(response.body.message).toBe("Student created successfully");
        expect(response.body.student.email).toBe("ria@gmail.com");
    });

    test("PUT student", async () => {
        const createResponse = await request(app)
            .post("/api/students")
            .set("Cookie", authCookie)
            .send({
                ...newStudent,
                password: "password123"
            });

        expect(createResponse.statusCode).toBe(201);

        const studentId = createResponse.body.student._id;

        const response = await request(app)
            .put(`/api/students/${studentId}`)
            .set("Cookie", authCookie)
            .send({
                name: "sam",
                email: "sam@gmail.com",
                department: "CSE",
                age: 22
            });

       expect(response.statusCode).toBe(200);
       expect(response.body.student.name).toBe("sam");
    });

    test("DELETE student", async () => {
        const createResponse = await request(app)
            .post("/api/students")
            .set("Cookie", authCookie)
            .send({
                ...newStudent,
                password: "password123"
            });

        expect(createResponse.statusCode).toBe(201);

        const studentId = createResponse.body.student._id;

        const response = await request(app)
            .delete(`/api/students/${studentId}`)
            .set("Cookie", authCookie);

        expect(response.statusCode).toBe(200);
        expect(response.body.message).toBe("Student deleted successfully");
    });
});