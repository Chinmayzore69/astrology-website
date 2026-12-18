//#region node_modules/.nitro/vite/services/ssr/assets/__23tanstack-start-server-fn-resolver-BxRTAHtY.js
var manifest = {
	"9520deaec0897fb74ad96c8f625097ebab70356d116aba3a1803089f32c2c0cf": {
		functionName: "generateJyotishReportFn_createServerFn_handler",
		importer: () => import("./_ssr/jyotish-ai-B4ypVjNF.mjs")
	},
	"9896761d59136135ea461bc2a8ec298543c1ce85d9fa56a57210b1902924a43d": {
		functionName: "askJyotishiFn_createServerFn_handler",
		importer: () => import("./_ssr/jyotish-ai-B4ypVjNF.mjs")
	}
};
async function getServerFnById(id, access) {
	const serverFnInfo = manifest[id];
	if (!serverFnInfo) throw new Error("Server function info not found for " + id);
	const fnModule = serverFnInfo.module ??= await serverFnInfo.importer();
	if (!fnModule) throw new Error("Server function module not resolved for " + id);
	const action = fnModule[serverFnInfo.functionName];
	if (!action) throw new Error("Server function module export not resolved for serverFn ID: " + id);
	return action;
}
//#endregion
export { getServerFnById as t };
