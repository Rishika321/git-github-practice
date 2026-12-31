
// MongoDB Practice - InternPulse
// Database: internpulse_debug
// Sample data for testing only

const dummyHash = "practice_only_not_a_real_password_hash";

db.users.insertMany([
    {
        name: "Aarav Shah",
        email: "aarav.test@example.com",
        passwordHash: dummyHash,
        role: "intern",
        department: "Engineering",
        mentorId: null,
        disabled: false
    },
    {
        name: "Meera Patel",
        email: "meera.test@example.com",
        passwordHash: dummyHash,
        role: "intern",
        department: "Engineering",
        mentorId: null,
        disabled: false
    },
    {
        name: "Kabir Mehta",
        email: "kabir.test@example.com",
        passwordHash: dummyHash,
        role: "intern",
        department: "Design",
        mentorId: null,
        disabled: false
    }
]);

// Query 1: Find the five latest updates

db.updates.find()
    .sort({ createdAt: -1 })
    .limit(5);


// Query 2: Find all blocked updates

db.updates.find({
    status: "Blocked"
});

// Query 3: Count updates by status
db.updates.aggregate([
    {
        $group: {
            _id: "$status",
            totalUpdates: { $sum: 1 }
        }
    }
]);

// Query 4: Find interns who posted no update on 2026-12-31

db.users.aggregate([
    {
        $match: {
            role: "intern"
        }
    },
    {
        $lookup: {
            from: "updates",
            let: {
                internId: { $toString: "$_id" }
            },
            pipeline: [
                {
                    $match: {
                        $expr: {
                            $and: [
                                { $eq: ["$userId", "$$internId"] },
                                { $eq: ["$dayKey", "2026-12-31"] }
                            ]
                        }
                    }
                }
            ],
            as: "todaysUpdates"
        }
    },
    {
        $match: {
            todaysUpdates: { $size: 0 }
        }
    },
    {
        $project: {
            name: 1,
            email: 1
        }
    }
]);