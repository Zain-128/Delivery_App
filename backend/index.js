import app from "./src/app.js";
import appConstants from "./src/constant.js";
import { ConnectToMongo } from "./src/configs/db.connect.js";




ConnectToMongo().then(() => {
    app.listen(appConstants.PORT, () => {
        console.log(`Server is running on port ${appConstants.PORT}`);
    });
}).catch((error) => {
    console.log(error);
});
